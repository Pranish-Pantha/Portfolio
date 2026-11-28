// Site-wide content. Edit this file to change the intro, links or skills.

export const site = {
  name: 'Pranish Pantha',
  title: 'Pranish Pantha · Software Engineer',
  description:
    'Software engineer at Roblox building distributed storage and data infrastructure for safety. Experienced in Rust, Python, Redis, Lance and Google Cloud.',
  url: 'https://pranishpantha.me',
  role: 'Software Engineer at Roblox',
  education: 'CS + Statistics, UNC ’23',
  googleAnalyticsId: 'G-VQQC1ZFBKG',
  links: [
    { label: 'GitHub', href: 'https://github.com/Pranish-Pantha' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranish-pantha/' },
  ],
  // Mirrors the "Experienced in" list on github.com/Pranish-Pantha
  skills: [
    { name: 'Rust', href: 'https://www.rust-lang.org/' },
    { name: 'Python', href: 'https://www.python.org/' },
    { name: 'Redis', href: 'https://redis.io/' },
    { name: 'Lance', href: 'https://lance.org/' },
    { name: 'Google Cloud', href: 'https://cloud.google.com/' },
  ],
} as const;
