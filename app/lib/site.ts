export const SITE = {
  name: 'Goated Prompts',
  // The site is served from https://pajaydev.github.io/goated-prompts.
  // With a custom domain, set url to it and base to ''.
  url: 'https://pajaydev.github.io',
  base: '/goated-prompts',
  tagline: 'Coding prompts that work, credited to the people who wrote them.',
  description:
    'A collection of coding prompts that developers actually use, grouped by when you reach for them and credited to the people who wrote them.',
  github: 'https://github.com/pajaydev/goated-prompts',
};

/** Path for a link inside the site, e.g. href('/cleanup-pass/'). */
export const href = (path: string) => SITE.base + path;

export const absoluteUrl = (path: string) => SITE.url + SITE.base + path;
