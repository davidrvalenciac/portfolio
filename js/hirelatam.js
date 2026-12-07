/* HireLATAM page only (hirelatam.html, loaded after work.js).
   David already sent this page to HireLATAM, so it keeps the experience
   timeline it had then (Nov 2026). The homepage uses the dates in work.js. */
(function () {
  const D = window.PORTFOLIO;
  D.experience = [
    { role: 'Marketing Specialist', org: 'TimeForge', note: 'US software company · Remote', date: 'Jun 2025 – Present' },
    { role: 'Founder & Growth Partner', org: 'BlueCode Studios', note: 'Web studio · Remote', date: 'May 2025 – Present' },
    { role: 'Marketing Specialist', org: 'Course Creation Boutique', note: 'US agency · Part-time, remote', date: 'Oct 2023 – Oct 2026' },
    { role: 'Marketing Specialist', org: 'Uassist.ME', note: 'Multiple client accounts · Remote', date: 'Nov 2023 – May 2025' },
    { role: 'Website Designer & Marketing Specialist', org: 'Freelance', note: 'Shopify, WordPress', date: 'Oct 2019 – Sep 2023' },
  ];
  const ccb = (D.websites || []).find((w) => w.name === 'Course Creation Boutique');
  if (ccb) ccb.year = '2023–2026';
})();
