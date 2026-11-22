const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { formatPoolData, isAllChoicesAnswer } = require('./pool-utils');
const { writeSingleFileMarkdown } = require('./outputs/single-file');

const expectedGeneralAllChoices = [
    'G0A02', 'G0A03', 'G1E04', 'G2E03', 'G2E12', 'G2E14', 'G3B02',
    'G4D03', 'G4E07', 'G5A10', 'G6B05', 'G7C08', 'G7C11', 'G8A06', 'G9C10',
];

test('recognizes all-choices answers in English and Spanish pools', () => {
    for (const answer of ['All these choices are correct', 'All these choices, including the examples above', 'Todas estas opciones', 'Todas estas opciones son correctas', '  TODAS estas  opciones son correctas.  ']) {
        assert.equal(isAllChoicesAnswer(answer), true, answer);
    }
    for (const answer of ['All of these', 'All these answers are correct', 'In at least some segment of all these bands', 'Todas las frecuencias de radio viajan a la misma velocidad', 'Ninguna de estas opciones']) {
        assert.equal(isAllChoicesAnswer(answer), false, answer);
    }
});

for (const lang of ['en', 'es']) {
    test(`General ${lang} retains all substantive options for the same 15 all-choices questions`, () => {
        const pool = require(`../../general2023/pool${lang === 'es' ? '.es' : ''}.json`);
        const original = structuredClone(pool);
        const formatted = formatPoolData(pool, lang);
        const allChoices = Object.keys(formatted.questions).filter(id => formatted.questions[id].allCorrect).sort();
        assert.deepEqual(allChoices, expectedGeneralAllChoices);
        assert.equal(Object.keys(formatted.questions).length, 423);
        for (const id of expectedGeneralAllChoices) {
            assert.equal(formatted.questions[id].answers.length, 4, id);
            assert.equal(formatted.questions[id].answers.filter(a => a.correct).length, 1, id);
        }
        assert.deepEqual(pool, original, 'formatting must not rewrite the synchronized pool');
    });
}

test('Spanish single-file output includes the options referred to by an all-choices answer', async t => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hambook-es-options-'));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    const output = path.join(root, 'book.md');
    const pool = require('../../general2023/pool.es.json');
    const question = pool.pool.flatMap(s => s.sections).flatMap(s => s.questions).find(q => q.id === 'G0A02');
    const book = {
        pool,
        parts: [{ content: 'Texto de estudio.', frontMatter: { questions: [question.id] } }],
    };
    await writeSingleFileMarkdown(book, output, root);
    const content = await fs.readFile(output, 'utf8');
    for (const [letter, answer] of Object.entries(question.answers)) {
        assert.ok(content.includes(`* **${letter}.**: ${answer}`), `missing option ${letter}`);
    }
});


test('formatted pool marks all-choices answers the same for every language argument', () => {
    const answers = [
        ['All these choices are correct', true],
        ['All these choices, including the examples above', true],
        ['All of these', false],
        ['All these answers are correct', false],
        ['Todas estas opciones son correctas', true],
    ];
    const pool = {
        valid_from: '2023-07-01', expires: '2027-06-30', updated: '2026-11-18', class: 'General',
        pool: [{ id: 'G1', name: 'Example', sections: [{ id: 'G1A', summary: 'Examples', questions:
            answers.map(([answer], index) => ({ id: `Q${index}`, text: 'Example?', answer: 'A', answers: { A: answer, B: 'Other' } }))
        }] }],
    };
    for (const lang of [undefined, 'en', 'es', 'default']) {
        const formatted = formatPoolData(pool, lang);
        answers.forEach(([, expected], index) => assert.equal(formatted.questions[`Q${index}`].allCorrect, expected));
    }
});

test('single-file output also treats "all of these" answers as all-choices', async t => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hambook-en-options-'));
    t.after(() => fs.rm(root, { recursive: true, force: true }));
    const examples = [
        ['All of these bands', true],
        ['All these choices, including the examples above', true],
        ['All these answers are correct', false],
        ['Todas estas opciones son correctas', true],
    ];
    for (const [index, [answer, allShown]] of examples.entries()) {
        const question = { id: 'Q1', text: 'Example?', answer: 'A', answers: { A: answer, B: 'Other option' } };
        const book = { pool: { pool: [{ sections: [{ questions: [question] }] }] },
            parts: [{ content: 'Teaching text.', frontMatter: { questions: ['Q1'] } }] };
        const output = path.join(root, `book-${index}.md`);
        await writeSingleFileMarkdown(book, output, root);
        const content = await fs.readFile(output, 'utf8');
        assert.equal(content.includes('* **B.**: Other option'), allShown, answer);
        assert.equal(content.includes('* **Answer**:'), !allShown, answer);
    }
});
