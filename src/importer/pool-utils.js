
// Titles for translated pools; the default (English) title is built below.
const POOL_TITLES = {
    es: (startYear, endYear, poolClass) => `Banco de preguntas de la clase ${poolClass} ${startYear}-${endYear}`,
};

// Recognize "all of the other options" answers in any pool language.
function isAllChoicesAnswer(answerText) {
    const normalized = String(answerText).trim().replace(/\s+/g, ' ').toLowerCase();
    return normalized.includes('all these choices')
        || /^todas estas opciones(?: son correctas)?[.!]?$/.test(normalized);
}

function formatPoolData(poolDoc, lang) {
    /** lang: optional language code (e.g. "es") for a translated pool */
    const startDate = new Date(poolDoc.valid_from);
    const endDate = new Date(poolDoc.expires);
    const startYear = startDate.getFullYear();
    const endYear = endDate.getFullYear();
    const updated = new Date(poolDoc.updated);

    // Some callers pass other values here, so only recognized language codes apply.
    const translated = Object.prototype.hasOwnProperty.call(POOL_TITLES, lang);
    const title = translated
        ? POOL_TITLES[lang](startYear, endYear, poolDoc['class'])
        : `${startYear} - ${endYear} ${poolDoc['class']} Class Question Pool`;

    // Record<string, Question>
    const questionMap = {};
    const subelements = [];

    for (const subel of poolDoc.pool) {
        const subDoc = {
            id: subel.id,
            name: subel.name,
            sections: [],
        };
        for (const sec of subel.sections) {
            const secDoc = {
                id: sec.id,
                summary: sec.summary,
                questions: [],
            }
            const qIds = secDoc.questions;

            for (const q of sec.questions) {
                const answers = q.answers;
                const allCorrect = isAllChoicesAnswer(answers[q.answer]);
                questionMap[q.id] = {
                    text: q.text,
                    fccpart: q.fccpart,
                    image: q.image,
                    allCorrect,
                    answers: Object.keys(q.answers).sort().map((key) => ({
                        letter: key,
                        text: q.answers[key],
                        correct: key === q.answer,
                    })),
                };
                qIds.push(q.id);
            }

            subDoc.sections.push(secDoc);
        }
        subelements.push(subDoc);
    }

    const poolOutput = {
        title,
        // e.g. "Mar 4, 2025",
        lastUpdate: updated.toLocaleDateString(translated ? lang : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' }),

        questions: questionMap,

        // Record<string, {id: string, name: string, sections: Section[]}>
        subelements,
    };

    return poolOutput;
}

module.exports = {
    formatPoolData,
    isAllChoicesAnswer,
};
