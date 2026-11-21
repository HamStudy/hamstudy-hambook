const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const { writeFrontMatter, getTitleSlug, adjustMarkdownHeaders, getLinkSlug } = require('../utils');
const { processImages } = require('../image-utils');
const { formatPoolData } = require('../pool-utils');
const { removeStaleFiles } = require('./stale-files');

const hugoRelImgPath = '/images';

// Shorten navigation labels only; keep source titles for stable URLs and headings.
function getDisplayTitle(section) {
    const intro = section.sections?.find(s => s.intro);
    const title = intro?.title || section.title;
    return title
        .replace(/^Chapter\s+(\d+):\s+(\S.*)$/i, '$1. $2')
        .replace(/^Section\s+(\d+(?:\.\d+)*):\s+(\S.*)$/i, '$1 $2');
}

/**
 * Writes all multilingual book versions to the correct Hugo content subdirectories.
 * @param {Object} books - { [lang]: { toc, parts, pool } }
 * @param {string} outputPath - Hugo project root
 * @param {string} sourcePath - Source root
 */
async function writeHugoMultilingualBook(books, outputPath, sourcePath) {
    // Assign translationKey using filePath (relative to content dir) for each section/part
    for (const [lang, book] of Object.entries(books)) {
        function assignKeys(parts) {
            for (const part of parts) {
                if (part.filePath) {
                    part.frontMatter = part.frontMatter || {};
                    if (part.frontMatter.translationKey) {
                        console.warn('Translation key already exists:', part.frontMatter.translationKey, 'for', part.filePath);
                    }
                    part.frontMatter.translationKey = crypto.createHash('md5').update(part.filePath).digest('hex');
                    // console.log('Assigning translationKey:', part.frontMatter.translationKey, `for ${lang} filePath:`, part.filePath);
                } else {
                    // console.warn('Missing filePath for part:', part);
                }
                if (part.sections) assignKeys(part.sections);
            }
        }
        assignKeys(book.parts);
    }

    // Always process and write the main pool.json to data/questions.json
    const mainPoolPath = path.join(sourcePath, 'pool.json');
    const dataDir = path.join(outputPath, 'data');
    const writtenDataFiles = [];
    await fs.mkdir(dataDir, { recursive: true });
    if (await fs.stat(mainPoolPath).then(() => true, () => false)) {
        const mainPoolContent = await fs.readFile(mainPoolPath, 'utf8');
        const mainPoolDoc = JSON.parse(mainPoolContent);
        const formattedMainPool = formatPoolData(mainPoolDoc);
        const questionsFile = path.join(dataDir, 'questions.json');
        await fs.writeFile(questionsFile, JSON.stringify(formattedMainPool, null, 2));
        writtenDataFiles.push(questionsFile);
    }

    // Write external pools (from questionPool overrides) to data/questions-{poolId}.json
    const defaultBook = books['default'] || Object.values(books)[0];
    if (defaultBook.externalPools) {
        for (const [poolId, poolData] of Object.entries(defaultBook.externalPools)) {
            const formattedPool = formatPoolData(poolData);
            const poolFile = path.join(dataDir, `questions-${poolId}.json`);
            await fs.writeFile(poolFile, JSON.stringify(formattedPool, null, 2));
            writtenDataFiles.push(poolFile);
        }
    }
    for (const [lang, book] of Object.entries(books)) {
        const langDir = lang === 'default' ? 'content' : `content.${lang}`;
        const outContentPath = path.join(outputPath, langDir);
        await writeHugoBook(book, outputPath, sourcePath, outContentPath);

        // If a pool.<lang>.json exists, process and write it to data/questions-<lang>.json
        if (lang === 'default') continue;
        const langPoolPath = path.join(sourcePath, `pool.${lang}.json`);
        if (await fs.stat(langPoolPath).then(() => true, () => false)) {
            const langPoolContent = await fs.readFile(langPoolPath, 'utf8');
            const langPoolDoc = JSON.parse(langPoolContent);
            const formattedLangPool = formatPoolData(langPoolDoc, lang);
            const langPoolFile = path.join(dataDir, `questions-${lang}.json`);
            await fs.writeFile(langPoolFile, JSON.stringify(formattedLangPool, null, 2));
            writtenDataFiles.push(langPoolFile);
        }
    }

    await removeStaleFiles(dataDir, writtenDataFiles, /^questions.*\.json$/);
}

// Patch: allow custom content path for multilingual
async function writeHugoBook(book, outputPath, sourcePath, customContentPath) {
    const contentPath = customContentPath || path.join(outputPath, 'content');
    const sourceDir = path.resolve(sourcePath);

    const imagesDir = path.join(outputPath, 'static');

    const writtenContentFiles = [];
    const writtenDataFiles = [];

    // Write pool.json to data/questions.json if not called from multilingual (which handles this itself)
    if (!customContentPath) {
        const mainPoolPath = path.join(sourcePath, 'pool.json');
        const dataDir = path.join(outputPath, 'data');
        await fs.mkdir(dataDir, { recursive: true });
        if (await fs.stat(mainPoolPath).then(() => true, () => false)) {
            const mainPoolContent = await fs.readFile(mainPoolPath, 'utf8');
            const mainPoolDoc = JSON.parse(mainPoolContent);
            const formattedMainPool = formatPoolData(mainPoolDoc);
            const questionsFile = path.join(dataDir, 'questions.json');
            await fs.writeFile(questionsFile, JSON.stringify(formattedMainPool, null, 2));
            writtenDataFiles.push(questionsFile);
        }
        // Write external pools for single-language books
        if (book.externalPools) {
            for (const [poolId, poolData] of Object.entries(book.externalPools)) {
                const formattedPool = formatPoolData(poolData);
                const poolFile = path.join(dataDir, `questions-${poolId}.json`);
                await fs.writeFile(poolFile, JSON.stringify(formattedPool, null, 2));
                writtenDataFiles.push(poolFile);
            }
        }
        await removeStaleFiles(dataDir, writtenDataFiles, /^questions.*\.json$/);
    }

    // Assign translationKey to parts and sections if not already assigned by multilingual process
    function assignKeys(parts) {
        for (const part of parts) {
            if (part.filePath) {
                part.frontMatter = part.frontMatter || {};
                if (!part.frontMatter.translationKey) {
                    part.frontMatter.translationKey = crypto.createHash('md5').update(part.filePath).digest('hex');
                }
            }
            if (part.sections) assignKeys(part.sections);
        }
    }
    assignKeys(book.parts);

    const writeChapter = async (chapter, currentPath, index, level = 1) => {
        const chptSlug = getTitleSlug(chapter);
        const chapterPath = path.join(currentPath, chptSlug);
        chapter.filename = chptSlug;
        await fs.mkdir(chapterPath, { recursive: true });

        if (chapter.sections?.length) {
            const intro = chapter.sections.find(s => s.intro);
            let introContent = writeFrontMatter({
                weight: index,
                ...intro?.frontMatter || {},
                title: getDisplayTitle(chapter),
            }) + (intro?.content || '');

            introContent = await processImages(introContent, sourceDir, imagesDir, hugoRelImgPath);
            introContent = adjustMarkdownHeaders(introContent);

            introContent.filename = '_index';
            const introFile = path.join(chapterPath, '_index.md');
            await fs.writeFile(introFile, introContent);
            writtenContentFiles.push(introFile);
        }

        let sectionIndex = 1;
        for (const section of chapter.sections) {
            if (section.intro) continue;
            if ('sections' in section) {
                await writeChapter(section, chapterPath, sectionIndex, level + 1);
            } else {
                const sectionSlug = getTitleSlug(section);
                const sectionFileName = `${sectionSlug}`;
                let sectionContent = writeFrontMatter({
                    weight: sectionIndex,
                    ...section.frontMatter || {},
                    title: getDisplayTitle(section),
                }) + section.content;

                sectionContent = await processImages(sectionContent, sourceDir, imagesDir, hugoRelImgPath);
                sectionContent = adjustMarkdownHeaders(sectionContent);

                section.filename = sectionFileName;
                const sectionFile = path.join(chapterPath, `${sectionFileName}.md`);
                await fs.writeFile(sectionFile, sectionContent);
                writtenContentFiles.push(sectionFile);
            }
            sectionIndex++;
        }
    };

    let partIndex = 1;

    for (const part of book.parts.filter(part => !part.intro)) {
        if (part.conclusion) {
            let conclusionContent = writeFrontMatter({
                weight: partIndex,
                ...part.frontMatter || {},
                title: getDisplayTitle(part),
            }) + part.content;

            conclusionContent = await processImages(conclusionContent, sourceDir, imagesDir, hugoRelImgPath);
            conclusionContent = adjustMarkdownHeaders(conclusionContent);

            part.filename = `conclusion`;
            const conclusionFile = path.join(contentPath, `${part.filename}.md`);
            await fs.writeFile(conclusionFile, conclusionContent);
            writtenContentFiles.push(conclusionFile);
        } else if (part.sections) {
            await writeChapter(part, contentPath, partIndex);
        } else {
            throw new Error('Invalid book structure: parts must have sections or a conclusion.', part);
        }
        partIndex++;
    }

    const tocContent = generateTableOfContents(book);
    const tocFile = path.join(contentPath, '_index.md');
    await fs.writeFile(tocFile, tocContent);
    writtenContentFiles.push(tocFile);

    await removeStaleFiles(contentPath, writtenContentFiles, /\.md$/);
}

function generateTableOfContents(book) {
    const intro = book.parts.find(part => part.intro);
    const frontMatter = {
        title: 'Table of Contents',
        ...(intro?.frontMatter || {}),
    };

    let toc = (intro?.content || '# Table of Contents') + '\n\n';

    const parts = book.parts.filter(part => !part.intro);
    for (const part of parts) {
        const partSlug = getLinkSlug(part);
        if (part.intro) { 
            continue;
        } else if (part.conclusion) {
            toc += `- [Conclusion]({{< relref "${getLinkSlug(part)}" >}})\n`;
            continue;
        }
        toc += `- [${getDisplayTitle(part)}](${partSlug}/)\n`;

        if ('sections' in part) {
            for (const chapter of part.sections) {
                if (chapter.intro) { 
                    continue;
                }
                if ('sections' in chapter) {
                    const chapterSlug = `${partSlug}/${getLinkSlug(chapter)}`;
                    toc += `  - [${getDisplayTitle(chapter)}]({{% relref "${chapterSlug}" %}})\n`;

                    for (const section of chapter.sections) {
                        if (!section.intro) {
                            const sectionSlug = `${chapterSlug}/${getLinkSlug(section)}`;
                            toc += `    - [${getDisplayTitle(section)}]({{% relref "${sectionSlug}" %}})\n`;
                        }
                    }
                } else {
                    const sectionSlug = `${partSlug}/${getLinkSlug(chapter)}`;
                    toc += `  - [${getDisplayTitle(chapter)}]({{% relref "${sectionSlug}" %}})\n`;
                }
            }
        } else {
            throw new Error('Invalid book structure: parts must have sections or a conclusion.', part);
        }
    }

    return writeFrontMatter(frontMatter) + toc;
}

module.exports = {
    writeHugoBook,
    writeHugoMultilingualBook
};
