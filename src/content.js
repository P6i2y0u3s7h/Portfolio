export const GROUPS = {
  Languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  Frontend: ['React', 'React Native', 'HTML', 'CSS', 'Tailwind', 'Framer Motion'],
  Backend: ['Node.js', 'Express', 'Spring Boot', 'FastAPI', 'Go', 'REST APIs'],
  Data: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'],
  Tools: ['Docker', 'Git', 'JWT', 'Postman', 'VS Code', 'Figma'],
  Core: ['DSA', 'OOP', 'System Design', 'Machine Learning', 'Testing', 'Software Engineering', 'Responsive Design', 'Data Analytics'],
};
export const SKILLS = Object.entries(GROUPS).flatMap(([g, ws]) => ws.map((w) => ({ w, g })));

export const PROJECTS = [
  {
    tag: 'AI · Privacy',
    title: 'PolicyGuard',
    em: 'AI',
    desc: 'Reads privacy policies and contracts so people don’t have to — risk detection, privacy alerts and a live risk score across web, desktop and mobile.',
    stack: ['React', 'React Native', 'Electron', 'Node.js', 'OpenAI', 'MongoDB', 'Docker'],
  },
  {
    tag: 'ML · Real-time',
    title: 'Release Risk',
    em: 'Heatmap',
    desc: 'A Random Forest model classifies every software release by risk, mapped as a live heatmap across teams and modules.',
    stack: ['TypeScript', 'React', 'FastAPI', 'scikit-learn', 'PostgreSQL'],
  },
  {
    tag: 'AI · Fashion',
    title: 'StarCloset',
    em: 'Myntra',
    desc: 'A conversational AI stylist that builds head-to-toe outfits from your occasion, budget and taste — powered by stylist personas.',
    stack: ['Go', 'Gin', 'Redis', 'PostgreSQL', 'LLM', 'Framer Motion'],
  },
];

export const STATS = [
  { label: 'LeetCode', value: 450, suffix: '+', h: 4.5 },
  { label: 'CodeChef', value: 500, suffix: '+', h: 5.0 },
  { label: 'GeeksforGeeks', value: 280, suffix: '+', h: 2.8 },
  { label: 'HackerRank', value: 20, suffix: '★', h: 2.0 },
];

export const JOURNEY = [
  {
    year: '2024',
    role: 'B.Tech · Computer Science Engineering',
    place: 'Sharda University',
    note: '2024 — Present · Third Year',
  },
  {
    year: '2025',
    role: 'Full Stack Development',
    place: 'Personal & Academic Projects',
    note: 'React.js · Node.js · Firebase · Web Development',
  },
  {
    year: '2026',
    role: 'AI/ML Intern',
    place: 'AiDoBot Technologies Pvt. Ltd.',
    note: 'May — June · 4 Weeks · AI/ML Fundamentals & Agentic AI',
  },
  
];

export const CERTS = [
  ['Google Workspace', 'Bring AI to Work Workshop'],
  ['Elewayte', 'Professional Career Counselling Webinar'],
  ['Unstop', 'Intellecthon 2K25 – National Level Hackathon'],
  ['Udemy', 'The Complete JavaScript Course 2025'],
  ['Sharda University', 'Three Days Python Workshop'],
  ['Sharda University', 'Internal Smart India Hackathon 2025'],
  ['Sharda University', 'Innovate Bharat Hackathon 2026'],
  ['Tech Zephyr', 'ML Hackathon – Special Mention'],
];