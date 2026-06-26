import fs from 'fs';

const faqs = JSON.parse(fs.readFileSync('./src/data/faqs.json', 'utf8'));

const content = `---
title: FAQ
description: Frequently asked questions about Chronix.
---

${faqs.map(faq => `### ${faq.question}

${faq.answer}
`).join('\n')}
`;

fs.writeFileSync('src/content/docs/faq-docs.md', content);
console.log('src/content/docs/faq-docs.md generated successfully');
