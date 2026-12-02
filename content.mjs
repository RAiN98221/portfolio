export const work = [
  {
    id: 'insurance',
    industry: 'Insurance',
    title: 'AI Quality, Evaluation & Governance',
    challenge: 'Manual reviews make it hard to apply guidelines consistently.',
    solution: 'Evaluate records against guidelines and link findings to the evidence.',
    steps: ['Review queue', 'AI evaluation', 'Findings and evidence'],
    panels: [
      { title: 'Review queue', items: ['Record A · Meets guidelines', 'Record B · Needs review', 'Record C · Flagged'] },
      { title: 'Evidence', items: ['Policy guideline', 'Record excerpt', 'Supporting note'] },
    ],
  },
  {
    id: 'retail',
    industry: 'Retail',
    title: 'Enterprise AI Assistants & Copilots',
    challenge: 'Store teams need quick answers to product questions.',
    solution: 'An AI assistant helps associates find product details and recommend mattresses.',
    steps: ['Associate question', 'Product knowledge', 'Suggested options'],
    panels: [
      { title: 'Associate question', items: ['Which mattresses have a firm feel?'] },
      { title: 'Product assistant', items: ['Firm foam mattress · Dense foam', 'Firm hybrid mattress · Pocket coils'] },
    ],
  },
];

export const approach = [
  ['search', 'Understand the workflow'],
  ['layers', 'Integrate with existing tools'],
  ['shield', 'Validate and monitor'],
];

export const site = {
  title: 'AI Integration & Enterprise Software Engineering | Portfolio',
  description: 'See how a senior software engineer integrates AI into insurance and retail workflows.',
  email: '',
  github: '',
  linkedin: '',
};
