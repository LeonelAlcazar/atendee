function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function guideMatches(query: string, topic: string, guide: { title: string; tags: string[] }) {
  const terms = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  const index = normalize([topic, guide.title, ...guide.tags].join(' '));
  return terms.every((term) => index.includes(term));
}
