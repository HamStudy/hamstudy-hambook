const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { writeSingleDirectoryBook } = require('./single-directory');

test('directory-book cleanup preserves hand-maintained Markdown without Git', async t => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hambook-dirbook-stale-'));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    const source = path.join(root, 'source');
    const output = path.join(root, 'output');
    const content = path.join(output, 'content');
    await fs.mkdir(source, { recursive: true });

    const book = {
        pool: {
            valid_from: '2023-07-01',
            expires: '2027-06-30',
            updated: '2026-11-18',
            class: 'General',
            pool: [],
        },
        parts: [{ title: 'Old Section', frontMatter: {}, content: 'Teaching text.' }],
    };
    await writeSingleDirectoryBook(book, output, source);
    const oldPage = path.join(content, '01-old-section.en.md');
    assert.ok((await fs.stat(oldPage)).isFile());
    await assert.rejects(fs.stat(path.join(content, 'cover.en.md')), { code: 'ENOENT' });

    // These belong to the EPUB template, not the numbered generated chapter set.
    const foreignFiles = new Map([
        ['cover.en.md', '---\nlayout: cover\n---\n'],
        ['notes.md', 'Hand-maintained EPUB notes.\n'],
    ]);
    for (const [filename, text] of foreignFiles) {
        await fs.writeFile(path.join(content, filename), text);
    }

    book.parts[0].title = 'Current Section';
    await writeSingleDirectoryBook(book, output, source);

    for (const [filename, text] of foreignFiles) {
        assert.equal(await fs.readFile(path.join(content, filename), 'utf8'), text);
    }
    await assert.rejects(fs.stat(oldPage), { code: 'ENOENT' });
    const currentPage = path.join(content, '01-current-section.en.md');
    assert.match(await fs.readFile(currentPage, 'utf8'), /Teaching text\./);
    assert.ok((await fs.stat(path.join(content, '00-table-of-contents.md'))).isFile());
});

test('Spanish directory book localizes its pool, navigation, and metadata', async t => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hambook-dirbook-es-'));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    const source = path.join(root, 'source');
    const output = path.join(root, 'output');
    await fs.mkdir(source, { recursive: true });
    const book = {
        pool: {
            valid_from: '2023-07-01',
            expires: '2027-06-30',
            updated: '2026-11-18',
            class: 'General',
            pool: [],
        },
        parts: [{ title: 'Antenas', frontMatter: {}, content: 'Texto en español.' }],
    };

    const result = await writeSingleDirectoryBook(book, output, source, 'es');
    const pool = JSON.parse(await fs.readFile(path.join(output, 'data/questions-es.json'), 'utf8'));
    assert.equal(pool.title, 'Banco de preguntas de la clase General 2023-2027');
    assert.equal(result.metadata.language, 'es-PR');
    assert.equal(result.tocFile, '00-table-of-contents.es.md');
    assert.match(await fs.readFile(path.join(output, 'content', result.tocFile), 'utf8'), /title: Tabla de contenido/);
    assert.equal(result.sections[0].filename, '01-antenas.es.md');
});


test('explicit English directory export keeps English navigation and metadata', async t => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hambook-dirbook-en-'));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    const source = path.join(root, 'source');
    const output = path.join(root, 'output');
    await fs.mkdir(source, { recursive: true });
    const book = { pool: {
        valid_from: '2023-07-01', expires: '2027-06-30', updated: '2026-11-18', class: 'General', pool: [],
    }, parts: [{ title: 'Antennas', frontMatter: {}, content: 'Teaching text.' }] };
    const result = await writeSingleDirectoryBook(book, output, source, 'en');
    assert.equal(result.metadata.language, 'en-US');
    assert.equal(result.tocFile, '00-table-of-contents.en.md');
    assert.match(await fs.readFile(path.join(output, 'content', result.tocFile), 'utf8'), /title: Table of Contents/);
    const pool = JSON.parse(await fs.readFile(path.join(output, 'data/questions-en.json'), 'utf8'));
    assert.equal(pool.title, '2023 - 2027 General Class Question Pool');
    await assert.rejects(fs.stat(path.join(output, 'content/cover.en.md')), { code: 'ENOENT' });
});
