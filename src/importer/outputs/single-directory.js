const fs = require('fs/promises');
const path = require('path');
const { processImages, convertPngToSvg } = require('../image-utils');
const { formatPoolData } = require('../pool-utils');
const { writeFrontMatter, getTitleSlug } = require('../utils');
const { removeStaleFiles } = require('./stale-files');

/**
 * 
 * @param {string} sourcePath 
 * @param {string} destPath 
 * @param {Record<string, any>} options 
 */
async function convertToPdfImageProcessor(sourcePath, destPath, options = {}) {
    return sourcePath;
    // const TmpFile = (await import('tempfile')).default;

    // if (sourcePath.endsWith('.svg')) {
    //     const outFile = TmpFile({ extension: 'png' });
    //     await convertPngToSvg(sourcePath, outFile);
    //     return outFile;
    // } else {
    //     return sourcePath;
    // }
}

// Labels for generated pages and metadata, by output language.
const DIRECTORY_LABELS = {
    en: { toc: 'Table of Contents', language: 'en-US' },
    es: { toc: 'Tabla de contenido', language: 'es-PR' },
};

/**
 * Writes book content to a Hugo project structure
 * @param {Object} book - The book object with parts and sections
 * @param {string} outputPath - The path to the Hugo project root
 * @param {string} sourcePath - The path to the source directory
 * @param {string|undefined} lang - Language code (e.g., 'es'), or undefined for default
 */
async function writeSingleDirectoryBook(book, outputPath, sourcePath, lang = undefined) {
    let fileIndex = 1;
    const contentDir = path.join(outputPath, 'content');
    const staticDir = path.join(outputPath, 'static', 'OEBPS');
    const imagesOutputDir = path.join(staticDir, 'images');
    const dataDir = path.join(outputPath, 'data');
    const sourceDir = path.resolve(sourcePath);

    const poolData = formatPoolData(book.pool, lang);
    const labels = DIRECTORY_LABELS[lang] || DIRECTORY_LABELS.en;

    // Create the necessary directories
    await fs.mkdir(contentDir, { recursive: true });
    await fs.mkdir(imagesOutputDir, { recursive: true });
    await fs.mkdir(dataDir, { recursive: true });

    // Write language-specific questions file
    const poolFilePath = lang && lang !== 'default'
        ? path.join(dataDir, `questions-${lang}.json`)
        : path.join(dataDir, 'questions.json');
    await fs.writeFile(poolFilePath, JSON.stringify(poolData, null, 2));

    // Keep track of processed images
    const processedImages = [];
    const epubFilenames = new Map();
    const epubSlugs = new Set();
    const exportedFiles = [];

    const saveSection = async (section, index, hugoPath) => {
        const sanitizedTitle = section.title.replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
        // Use .md for default, .<lang>.md for others
        const ext = lang && lang !== 'default' ? `.${lang}.md` : '.en.md';
        const filename = `${String(index).padStart(2, '0')}-${sanitizedTitle}${ext}`;
        const filePath = path.join(contentDir, filename);
        epubFilenames.set(hugoPath, filename);
        exportedFiles.push(filePath);

        // Add weight to the frontmatter
        const frontMatter = {
            ...section.frontMatter,
            weight: index,
            title: section.title
        };
        if (frontMatter.slug) epubSlugs.add(String(frontMatter.slug));

        // Create content with frontmatter
        const contentWithFrontmatter = writeFrontMatter(frontMatter) + section.content;

        // Process the content to handle images and collect image info
        const processedContent = await processImages(contentWithFrontmatter, sourceDir, outputPath, 'images', {
            imagesDir: path.relative(outputPath, imagesOutputDir),
            urlPrefix: 'images',
            preprocess: convertToPdfImageProcessor,
            imageCallback: (imagePath, imgOutPath, mediaType) => {
                // Add to processed images list if not already included
                const relativePath = path.relative(path.join(imagesOutputDir, '..'), imgOutPath);
                const imageId = relativePath.replace(/[^a-zA-Z0-9]/g, '-');

                // Check if this image is already in the list
                if (!processedImages.some(img => img.id === imageId)) {
                    processedImages.push({
                        id: imageId,
                        path: relativePath,
                        mediaType
                    });
                }
            }
        });

        await fs.writeFile(filePath, processedContent);
        return { filename, frontMatter };
    };

    let tocContent = '';
    const sectionFiles = [];

    const processSections = async (sections, level = 0, hugoParentPath = '') => {
        const indent = '    '.repeat(level + 1); // Extra indentation for the HTML
        for (const section of sections) {
            if (section.frontMatter?.epub === false) {
                continue;
            }
            const hugoPath = section.conclusion && level === 0
                ? 'conclusion'
                : path.posix.join(hugoParentPath, getTitleSlug(section));
            if ('sections' in section && Array.isArray(section.sections)) {
                const intro = (section.sections?.find(s => s.intro));
                // Add a header for this section group
                if (intro) {
                    const title = section.title.replace(/[0-9]+\. /, '');
                    const { filename, frontMatter } = await saveSection(intro, fileIndex++, hugoPath);
                    const epubType = frontMatter.epubtype || 'chapter';

                    tocContent += `${indent}<li>\n`
                        + `${indent}    <a href="{{% booklink "${filename}" %}}" epub:type="${epubType}">${frontMatter.title || title}</a>`;

                    sectionFiles.push({ title: section.title, filename });
                    section.sections = section.sections.filter(s => !s.intro);

                    // If there are subsections, add a nested list
                    if (section.sections.length > 0) {
                        tocContent += `\n${indent}    <ol>`;
                        await processSections(section.sections, level + 1, hugoPath);
                        tocContent += `\n${indent}    </ol>`;
                    }

                    tocContent += `\n${indent}</li>`;
                } else {
                    // Just a section title with subsections
                    tocContent += `${indent}<li>\n`
                        + `${indent}    <span>${section.title}</span>\n`
                        + `${indent}    <ol>`;

                    // Process subsections
                    await processSections(section.sections, level + 1, hugoPath);

                    tocContent += `\n${indent}    </ol>`
                        + `${indent}</li>`;
                }
            } else {
                // Save the section and add to TOC
                const { filename, frontMatter } = await saveSection(section, fileIndex++, hugoPath);
                const epubType = frontMatter.epubtype || 'chapter';

                tocContent += `${indent}<li>\n`
                    + `${indent}    <a href="{{% booklink "${filename}" %}}" epub:type="${epubType}">${frontMatter.title || section.title}</a>\n`
                    + `${indent}</li>`;

                sectionFiles.push({ title: section.title, filename });
            }
        }
    };

    // Table of contents content with HTML directly
    tocContent += `<ol>`
        + `<li epub:type="cover"><a href="cover.xhtml">{{% T "cover" %}}</a></li>\n`;

    await processSections(book.parts);

    // Close the HTML tags
    tocContent += `\n</ol>\n`;

    if (book.conclusion) {
        const filename = await saveSection(book.conclusion, fileIndex++, 'conclusion');
        tocContent += `- [${book.conclusion.title}](${filename})\n`;
        sectionFiles.push({ title: book.conclusion.title, filename });
    }

    // Source page references use the web book's hierarchy; EPUB uses flat, numbered files.
    // Wait until every section has a filename so forward references work too.
    for (const filePath of exportedFiles) {
        const content = await fs.readFile(filePath, 'utf8');
        const rewritten = content.replace(
            /(\]\(\s*\{\{(?:<|%)\s*(?:relref|pageref)\s+)(["'])([^"']+)\2(?=\s*(?:"[^"]*"|'[^']*')?\s*(?:>|%)\}\}\s*\))/g,
            (match, prefix, quote, destination) => {
                const fragmentIndex = destination.indexOf('#');
                const target = fragmentIndex < 0 ? destination : destination.slice(0, fragmentIndex);
                const fragment = fragmentIndex < 0 ? '' : destination.slice(fragmentIndex);
                // Let pageref resolve section numbers and explicit slugs after export.
                if (/\bpageref\s+$/.test(prefix) && (
                    /^[0-9]+\.[0-9]+$/.test(target) ||
                    (!target.includes('/') && epubSlugs.has(target))
                )) return match;
                const hugoPath = target.replace(/^\/+|\/+$/g, '')
                    .replace(/\.md$/, '').replace(/\/_index$/, '');
                const filename = epubFilenames.get(hugoPath);
                return filename ? `${prefix}${quote}${filename}${fragment}${quote}` : match;
            }
        );
        if (rewritten !== content) await fs.writeFile(filePath, rewritten);
    }

    // Write the table of contents with frontmatter
    const tocFrontMatter = {
        title: labels.toc,
        weight: 0,
        layout: "toc",
    };
    // Use .md for default, .<lang>.md for others
    const tocExt = lang && lang !== 'default' ? `.${lang}.md` : '.md';
    const tocWithFrontMatter = writeFrontMatter(tocFrontMatter) + tocContent;
    const tocFilePath = path.join(contentDir, `00-table-of-contents${tocExt}`);
    await fs.writeFile(tocFilePath, tocWithFrontMatter);

    // Remove obsolete numbered exports, but never template pages such as cover.en.md.
    // Those pages are maintained separately and are not generated by this importer.
    await removeStaleFiles(contentDir, [...exportedFiles, tocFilePath], /^\d{2,}-.+\.md$/);

    // Write a metadata file that can be used for EPUB generation
    const metadata = {
        title: book.toc?.title || "Book Title",
        author: book.toc?.frontMatter?.author || "Unknown Author",
        sections: sectionFiles,
        date: new Date().toISOString().split('T')[0],
        language: book.toc?.frontMatter?.language || labels.language
    };

    // Write bookImages.json for EPUB generation
    await fs.writeFile(
        path.join(dataDir, 'bookImages.json'),
        JSON.stringify(processedImages, null, 2)
    );

    await fs.writeFile(
        path.join(dataDir, 'book.json'),
        JSON.stringify(metadata, null, 2)
    );

    await fs.mkdir(path.join(outputPath, 'data'), { recursive: true });

    return {
        tocFile: `00-table-of-contents${tocExt}`,
        sections: sectionFiles,
        metadata,
        images: processedImages
    };
}

module.exports = {
    writeSingleDirectoryBook
};
