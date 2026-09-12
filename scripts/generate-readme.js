// scripts/generate-readme.js
// Regenerates README.md from data/benefits.json with a scannable, mobile-first format.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const jsonPath = path.join(root, 'data', 'benefits.json');
const readmePath = path.join(root, 'README.md');

const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const categories = {};
for (const item of data) {
  if (!categories[item.category]) categories[item.category] = [];
  categories[item.category].push(item);
}

const categoryOrder = [
  'Software & Development',
  'Design & Creative Tools',
  'Cloud Services & Credits',
  'Learning Platforms',
  'Productivity & Office',
  'AI & Research',
  'Professional & Entertainment',
];

const totalBenefits = data.length;
const totalCategories = Object.keys(categories).length;

const svg = (pathD, size = 24) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pathD}</svg>`;

const icons = {
  main: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5l6 3 6-3v-5"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  layout: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  scale: '<path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/>',
  link: '<path d="M10 13a5 3 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 3 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.093 0-.628.512-1.14 1.14-1.14h2.28c3.78 0 6.84-3.06 6.84-6.84C22 6.5 17.5 2 12 2z"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
};

const categoryIcons = {
  'Software & Development': icons.code,
  'Design & Creative Tools': icons.palette,
  'Cloud Services & Credits': icons.cloud,
  'Learning Platforms': icons.book,
  'Productivity & Office': icons.list,
  'AI & Research': icons.cpu,
  'Professional & Entertainment': icons.users,
};

const headingIcon = {
  'Contents': icons.list,
  'How a .edu Email Helps': icons.help,
  'Quick Start Paths': icons.zap,
  'Benefits by Use Case': icons.layout,
  'All Benefits': icons.box,
  'Verification Methods': icons.shield,
  'Best Practices': icons.check,
  'Contributing': icons.users,
  'Reference': icons.book,
  'Disclaimer': icons.alert,
  'International Notes': icons.globe,
  'Pro Tips': icons.zap,
  'Creator': icons.users,
  'License': icons.check,
  'Additional Resources': icons.link,
};

// Heading icon rendering strategy:
// We place a small inline SVG immediately before each ## heading on its own line.
// GitHub Markdown allows standalone HTML, and anchors still resolve from the heading text.
const renderHeadingIcon = (title) => {
  const iconPath = headingIcon[title];
  if (!iconPath) return '';
  const svgTag = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPath}</svg>`;
  return `<span style="display:inline-flex;align-items:center;gap:8px;">${svgTag}</span>\n\n`;
};

const badge = (type) => {
  const styles = {
    free: 'background:#dcfce7;color:#166534;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;',
    discount: 'background:#fef9c3;color:#854d0e;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;',
    credits: 'background:#e0e7ff;color:#3730a3;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;',
  };
  const style = styles[type] || 'background:#f3f4f6;color:#374151;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;';
  return `<span style="${style}">${type.toUpperCase()}</span>`;
};

const getCtaText = (name) => {
  return `Claim ${name}`;
};

const escapeHtml = (text) => {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

let readme = '';

// Title
readme += `# .edu Email Benefits Hub\n\n`;

// Hero
readme += `> **${totalBenefits} cataloged student benefits** across ${totalCategories} categories. Search, filter, and claim tools for development, design, cloud, learning, and more.\n\n`;

// Badges
readme += `[![Live Site](https://img.shields.io/badge/Live%20Site-Visit%20Now-3b82f6?style=for-the-badge&logoColor=white)](https://aashish-po.github.io/edu-email-benefits/)\n`;
readme += `[![Benefits](https://img.shields.io/badge/Benefits-${totalBenefits}-22d3ee?style=for-the-badge&logoColor=white)](https://aashish-po.github.io/edu-email-benefits/)\n`;
readme += `[![License](https://img.shields.io/badge/License-MIT-a78bfa?style=for-the-badge&logoColor=white)](LICENSE)\n`;
readme += `[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-4ade80?style=for-the-badge&logoColor=white)](CONTRIBUTING.md)\n\n`;

// Regional note (collapsed)
readme += `<details>\n`;
readme += `<summary>Regional and eligibility notes</summary>\n\n`;
readme += `Most benefits are available internationally, but some are region-specific. Check each provider's page for current eligibility, student status requirements, and any institutional restrictions. Benefits with region notes in the catalog may only apply to certain countries or schools.\n\n`;
readme += `</details>\n\n---\n\n`;

// TOC
readme += `${renderHeadingIcon('Contents')}## Contents\n\n`;
readme += `- [How a .edu Email Helps](#how-a-edu-email-helps)\n`;
readme += `- [Quick Start Paths](#quick-start-paths)\n`;
readme += `- [Benefits by Use Case](#benefits-by-use-case)\n`;
for (const cat of categoryOrder) {
  if (categories[cat]) {
    const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    readme += `- [${cat}](#${slug})\n`;
  }
}
readme += `- [Verification Methods](#verification-methods)\n`;
readme += `- [Best Practices](#best-practices)\n`;
readme += `- [Contributing](#contributing)\n`;
readme += `- [Reference](#reference)\n`;
readme += `- [Disclaimer](#disclaimer)\n\n---\n\n`;

// How a .edu Email Helps
readme += `${renderHeadingIcon('How a .edu Email Helps')}## How a .edu Email Helps\n\n`;
readme += `Your \`.edu\` email is one of several paths to student benefits. Other verification methods include the GitHub Education Pack, institutional access through your school, and provider-specific processes. Using your \`.edu\` email is often the fastest way to confirm student status because many services check the domain against the EDUCAUSE registry automatically.\n\n---\n\n`;

// Quick Start Paths
readme += `${renderHeadingIcon('Quick Start Paths')}## Quick Start Paths\n\n`;
readme += `Choose the path that fits your goals:\n\n`;
readme += `- **Developer**\n`;
readme += `  - Verify at [GitHub Education Pack](https://education.github.com/pack)\n`;
readme += `  - Claim [JetBrains IDEs](https://www.jetbrains.com/education/) and [GitHub Pro](https://github.com/education/students)\n`;
readme += `  - Add cloud credits from [Azure for Students](https://azure.microsoft.com/free/students/)\n`;
readme += `  - Explore the Software & Development section for more tools\n\n`;
readme += `- **Designer**\n`;
readme += `  - Verify at [Figma Education](https://www.figma.com/education/)\n`;
readme += `  - Claim [Autodesk Education](https://www.autodesk.com/education/home) for 3D and CAD\n`;
readme += `  - Add [Canva Education](https://www.canva.com/education/) for graphics\n`;
readme += `  - Explore the Design & Creative Tools section\n\n`;
readme += `- **Data / Cloud Learner**\n`;
readme += `  - Sign up for [AWS Educate](https://aws.amazon.com/education/awseducate/) or [Azure for Students](https://azure.microsoft.com/free/students/)\n`;
readme += `  - Claim [DataCamp Student](https://www.datacamp.com/pricing/student) for data skills\n`;
readme += `  - Add cloud credits and learning platforms\n`;
readme += `  - Explore Cloud Services & Credits and Learning Platforms\n\n`;
readme += `- **General Browsing**\n`;
readme += `  - Use the search bar to find specific tools\n`;
readme += `  - Filter by category or benefit type (FREE, DISCOUNT, CREDITS)\n`;
readme += `  - Check the verification method before claiming\n`;
readme += `  - Explore all 7 categories below\n\n---\n\n`;

// Benefits by Use Case
readme += `${renderHeadingIcon('Benefits by Use Case')}## Benefits by Use Case\n\n`;
readme += `These are example stacks to help you plan. Availability and terms vary by institution, region, and verification status.\n\n`;
readme += `**Web Development**\n\n`;
readme += `- GitHub Pro for private repos and Copilot access\n`;
readme += `- JetBrains IDEs for professional development tools\n`;
readme += `- Cloud hosting credits for deploying projects\n`;
readme += `- Related links: [GitHub Education Pack](https://education.github.com/pack) · [JetBrains Education](https://www.jetbrains.com/education/) · [Azure for Students](https://azure.microsoft.com/free/students/)\n\n`;
readme += `**UI/UX Design**\n\n`;
readme += `- Figma Education for collaborative design and prototyping\n`;
readme += `- Autodesk Education for 3D modeling and CAD\n`;
readme += `- Canva Education for graphics and presentations\n`;
readme += `- Related links: [Figma Education](https://www.figma.com/education/) · [Autodesk Education](https://www.autodesk.com/education/home) · [Canva Education](https://www.canva.com/education/)\n\n`;
readme += `**Data Science**\n\n`;
readme += `- DataCamp Student for interactive data science courses\n`;
readme += `- Cloud credits for running experiments and hosting models\n`;
readme += `- Learning platforms for certifications\n`;
readme += `- Related links: [DataCamp Students](https://www.datacamp.com/pricing/student) · [Azure for Students](https://azure.microsoft.com/free/students/) · [Educative](https://www.educative.io/github-students)\n\n`;
readme += `**General Productivity**\n\n`;
readme += `- Notion Education for notes and project management\n`;
readme += `- Microsoft 365 Education for documents, email, and collaboration\n`;
readme += `- Office tools for students\n`;
readme += `- Related links: [Notion for Education](https://www.notion.so/product/notion-for-education) · [Microsoft Education](https://www.microsoft.com/education)\n\n---\n\n`;

// All Benefits
readme += `${renderHeadingIcon('All Benefits')}## All Benefits\n\n`;

for (const cat of categoryOrder) {
  if (!categories[cat]) continue;
  readme += `### ${cat}\n\n`;
  for (const item of categories[cat]) {
    const b = badge(item.type);
    const desc = item.desc && item.desc.trim() ? item.desc.trim() : 'Student benefit available through verified enrollment.';
    const ctaText = getCtaText(item.name);
    const safeName = escapeHtml(item.name);
    const safeDesc = escapeHtml(desc);
    const safeVerification = escapeHtml(item.verification);
    readme += `- **[${safeName}](${item.link})** ${b}: ${safeDesc}\n`;
    readme += `  - Verification: ${safeVerification}\n`;
    readme += `  - [${ctaText} →](${item.link})\n\n`;
  }
}

// Verification Methods
readme += `${renderHeadingIcon('Verification Methods')}## Verification Methods\n\n`;
readme += `### Direct Student Verification\n\n`;
readme += `Services that check your \`.edu\` email against the EDUCAUSE registry. This is often the fastest path because verification happens automatically when you enter your email at signup.\n\n`;
readme += `Services using this method include JetBrains, Figma, Notion, Microsoft Office 365, and many others.\n\n---\n\n`;

readme += `### GitHub Education Pack\n\n`;
readme += `Apply at [education.github.com/pack](https://education.github.com/pack). The pack uses \`.edu\` email verification or student ID upload. Once approved, it unlocks a bundle of partner benefits.\n\n`;
readme += `Benefits include GitHub Copilot Pro, GitHub Pro, cloud credits, free domains, and more.\n\n---\n\n`;

readme += `### Institutional Access\n\n`;
readme += `Some benefits are automatically available through your school's existing subscriptions. Check with your IT department to see if you already have access to tools like Microsoft Office 365, Zoom Pro, or LinkedIn Learning.\n\n`;
readme += `This path requires no separate application if your institution participates.\n\n---\n\n`;

readme += `### Provider-Specific Verification\n\n`;
readme += `Some services use their own verification process, such as SheerID or document upload. Check the provider's student page for current requirements and processing time.\n\n`;

// Best Practices (collapsed)
readme += `${renderHeadingIcon('Best Practices')}## Best Practices\n\n`;
readme += `<details>\n`;
readme += `<summary>Best Practices</summary>\n\n`;
readme += `**Checklist**\n\n`;
readme += `- [ ] Set up email forwarding for your \`.edu\` address so you do not miss verification or renewal notices\n`;
readme += `- [ ] Use a password manager to track credentials across services\n`;
readme += `- [ ] Set yearly re-verification reminders for benefits that require it\n`;
readme += `- [ ] Verify regional availability before relying on a benefit\n`;
readme += `- [ ] Bookmark official student pages rather than homepages\n`;
readme += `- [ ] Report broken links or expired benefits via an issue or PR\n\n`;
readme += `**Notes**\n\n`;
readme += `Most benefits require annual re-verification. After graduation, your \`.edu\` email typically works until the end of the academic year, after which benefits expire or require paid upgrades.\n\n`;
readme += `</details>\n\n---\n\n`;

// Reference (collapsed)
readme += `${renderHeadingIcon('Reference')}## Reference\n\n`;
readme += `<details>\n`;
readme += `<summary>Reference</summary>\n\n`;
readme += `**Eligibility Notes**\n\n`;
readme += `- Benefits listed here are accurate as of the publication date. Providers change terms frequently.\n`;
readme += `- Always verify the current offer at the official link before relying on it.\n`;
readme += `- Some benefits are limited to accredited institutions or specific regions.\n`;
readme += `- This repository is community-maintained and not affiliated with, endorsed by, or sponsored by any of the listed services.\n\n`;
readme += `**Glossary**\n\n`;
readme += `- **\`.edu\` email** — an email address from an accredited educational institution registered in the EDUCAUSE registry.\n`;
readme += `- **Student verification** — the process a provider uses to confirm student status, including \`.edu\` email checks, SheerID, document uploads, or institutional partnerships.\n`;
readme += `- **GitHub Education Pack** — a program at education.github.com that unlocks partner benefits after approval.\n`;
readme += `- **Institutional access** — benefits automatically available through a school's subscription.\n\n`;
readme += `</details>\n\n---\n\n`;

// Contributing
readme += `${renderHeadingIcon('Contributing')}## Contributing\n\n`;
readme += `Found a benefit that is missing or outdated? Open an issue or submit a PR.\n\n`;
readme += `1. **Verify the benefit is current** — test it yourself with a \`.edu\` email or documented eligibility path.\n`;
readme += `2. **Use official links** — link directly to the student signup page.\n`;
readme += `3. **Keep descriptions concise** — one or two sentences explaining the student value.\n`;
readme += `4. **Note the verification method** accurately.\n`;
readme += `5. **Submit a PR** with a clear title, such as \`add: ServiceName student benefit\`.\n\n`;
readme += `See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.\n\n---\n\n`;

// International Notes
readme += `${renderHeadingIcon('International Notes')}## International Notes\n\n`;
readme += `### US Students\n\n`;
readme += `- Access to **Google One AI Premium** (free 2 years)\n`;
readme += `- Most cloud credits favour US billing\n`;
readme += `- Spotify verification works worldwide\n\n`;
readme += `### UK & EU Students\n\n`;
readme += `- JetBrains, Figma, Microsoft Office all verified instantly\n`;
readme += `- Some benefits (AWS Educate, Azure) require additional documentation\n`;
readme += `- Check your institution's IT portal first\n\n`;
readme += `### India & Other Regions\n\n`;
readme += `- GitHub Education Pack works worldwide\n`;
readme += `- JetBrains and Figma: instant \`.edu\` verification\n`;
readme += `- Some cloud credits (Google, AWS) region-restricted\n`;
readme += `- Try **SheerID** if regional blocks appear\n\n`;
readme += `**Pro tip:** If a service says "not available in your region," try the GitHub Education Pack — it's the most globally accessible.\n\n---\n\n`;

// Pro Tips
readme += `${renderHeadingIcon('Pro Tips')}## Pro Tips\n\n`;
readme += `1. **Claim everything at signup** — you won't use every tool, but they're free. Cancel later if needed.\n\n`;
readme += `2. **Use your \`.edu\` email everywhere** — it's your skeleton key to automatic verification.\n\n`;
readme += `3. **Exploit the 1-month trials** — many services offer extended free trials to students (Grammarly, Typeform, etc.).\n\n`;
readme += `4. **Bundle cloud credits** — if you use multiple cloud providers, stack their free tiers + student credits for max impact.\n\n`;
readme += `5. **Refer friends** — some services (Digital Ocean, AWS) give referral bonuses; share with classmates.\n\n`;
readme += `6. **Download everything offline** — some benefits (LinkedIn Learning courses, Coursera recordings) let you download for offline access. Do this before graduating.\n\n---\n\n`;

// Creator
readme += `${renderHeadingIcon('Creator')}## Creator\n\n`;
readme += `### Aashish Poudel\n\n`;
readme += `This project was created and maintained by Aashish Poudel.\n\n`;
readme += `### Connect with Me\n\n`;
readme += `[![GitHub](https://img.shields.io/badge/GitHub-Aashish--po-black?style=for-the-badge&logo=github)](https://github.com/Aashish-po)  \n`;
readme += `[![Instagram](https://img.shields.io/badge/Instagram-aa__shish_07-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/aa__shish_07)  \n`;
readme += `[![LeetCode](https://img.shields.io/badge/LeetCode-aa__shish_07-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/aa__shish_07)  \n`;
readme += `[![Email](https://img.shields.io/badge/Email-poudelashish572@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:poudelashish572@gmail.com)  \n`;
readme += `[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aashish%20Paudel-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aashish-paudel-3)\n\n---\n\n`;

// Disclaimer
readme += `${renderHeadingIcon('Disclaimer')}## Disclaimer\n\n`;
readme += `All benefits listed are accurate as of the publication date. Services change their offerings, terms, and verification methods frequently. Always verify the current offer at the official link before relying on it. This repository is community-maintained and is not affiliated with, endorsed by, or sponsored by any of the listed services.\n\n`;
readme += `**Graduation note:** Your \`.edu\` email typically works until the end of the academic year you graduate. After that, benefits expire or require paid upgrades. Plan accordingly.\n\n---\n\n`;

// License
readme += `${renderHeadingIcon('License')}## License\n\n`;
readme += `MIT — free to use, share, modify, and build upon.\n\n---\n\n`;

// Additional Resources
readme += `${renderHeadingIcon('Additional Resources')}## Additional Resources\n\n`;
readme += `- **[GitHub Education Pack](https://education.github.com/pack)** — Apply for the pack that unlocks many partner benefits.\n`;
readme += `- **[EDUCAUSE](https://www.educause.edu/)** — Registry of \`.edu\` domains that verification services check.\n`;
readme += `- **[SheerID](https://www.sheerid.com/)** — Third-party student verification used by many brands.\n`;
readme += `- **[Unidays](https://www.myunidays.com/)** — Alternative student verification with exclusive deals.\n\n---\n\n`;

// Footer
readme += `<p align="center">\n`;
readme += `  Made for students, by students &nbsp;·&nbsp;\n`;
readme += `  <a href="https://education.github.com/pack">GitHub Education</a> &nbsp;·&nbsp;\n`;
readme += `  <a href="https://aashish-po.github.io/edu-email-benefits/">Live Site</a>\n`;
readme += `</p>\n`;

fs.writeFileSync(readmePath, readme);
console.log(`README.md generated with ${totalBenefits} benefits across ${totalCategories} categories`);
