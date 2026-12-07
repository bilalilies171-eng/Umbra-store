import {
  FALLBACK_UNAVAILABLE,
  KNOWLEDGE_BASE,
  Language,
  UNAVAILABLE_KEYWORDS
} from '../data/knowledge';

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function tokenMatchesKeyword(token: string, keyword: string): boolean {
  if (token === keyword) return true;
  if (token.length >= 4 && keyword.length >= 4) {
    if (token.includes(keyword) || keyword.includes(token)) return true;
    const maxDist = keyword.length >= 6 ? 2 : 1;
    if (levenshtein(token, keyword) <= maxDist) return true;
  }
  return false;
}

export function resolveBotReply(query: string, lang: Language): string {
  const normalized = normalizeText(query);
  if (!normalized) {
    return FALLBACK_UNAVAILABLE[lang];
  }

  const tokens = normalized.split(' ');

  // Check explicitly unavailable facts first (prices, street address, hours)
  const asksUnavailable = UNAVAILABLE_KEYWORDS.some((kw) => {
    const normKw = normalizeText(kw);
    if (normalized.includes(normKw)) return true;
    return tokens.some((tok) => tokenMatchesKeyword(tok, normKw));
  });

  if (asksUnavailable) {
    return FALLBACK_UNAVAILABLE[lang];
  }

  let bestScore = 0;
  let bestEntryId: string | null = null;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      const normKw = normalizeText(kw);
      if (normalized.includes(normKw)) {
        score += 3;
      } else if (tokens.some((tok) => tokenMatchesKeyword(tok, normKw))) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntryId = entry.id;
    }
  }

  if (bestEntryId && bestScore >= 2) {
    const matched = KNOWLEDGE_BASE.find((e) => e.id === bestEntryId);
    if (matched) return matched.answer[lang];
  }

  return FALLBACK_UNAVAILABLE[lang];
}
