export const portfolioDescription = 'I build AI systems, from multi-agent workflows to the pipelines and platforms research runs on.';

export const projectGroups = [
  {
    anchor: 'research',
    title: 'Research',
    ids: ['human-ai-collaboration', 'biosynthesis-paper-database', 'protein-language-models', 'synthetic-pilot-lab'],
  },
  { anchor: 'industry', title: 'Industry experience', ids: ['zeek'] },
  { anchor: 'selected-projects', title: 'Projects', ids: ['fieldlens', 'csaw-llm-ctf', 'roomwise'] },
];

export const selectedWork = projectGroups.flatMap(group => group.ids);

export const coursework = ['camp', 'hinglish-ner', 'salary-regression'];
