import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked, Renderer } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { decodeHTML, escapeText } from 'entities';
import { z } from 'zod';
import { blogTopics } from '../content/blog-topics';
import { rubros } from '../content/rubros';

/** Front-matter value for a guide that fits no rubro page. */
export const NO_RUBRO = 'ninguno';
import { argentinaToday } from './dates';

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const slug = z.string().regex(slugPattern);
const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const parsed = new Date(value);
    return (
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === value
    );
  }, 'Invalid calendar date');
const schema = z
  .object({
    title: z.string().min(15).max(115),
    seoTitle: z.string().min(15).max(68),
    description: z.string().min(70).max(180),
    summary: z.string().min(80).max(600),
    publishedAt: date,
    updatedAt: date,
    showPlanPrices: z.boolean().optional(),
    // Opt in to the message picker. The count must match the published examples.
    messageCount: z.number().int().positive().optional(),
    category: z.enum(blogTopics.map((topic) => topic.slug)),
    // The /casos-de-uso page this guide belongs to, when its topic's default
    // (rubroByTopic) is wrong or missing. Drives the rubro link and the demo CTAs.
    // `ninguno` opts out when no rubro fits: the post closes on a service or /demo.
    rubro: z
      .union([z.enum(rubros.map((rubro) => rubro.slug)), z.literal(NO_RUBRO)])
      .optional(),
    sector: z.string().min(3).optional(),
    tags: z.array(z.string().min(2)).min(2).max(6),
    related: z.array(slug).min(2).max(4),
    draft: z.boolean().default(false),
    // Keep the sales opening separate from search metadata and the short answer.
    salesIntro: z.array(z.string().trim().min(15).max(220)).min(2).max(3).optional(),
    // Opt-in contact button under the description, for a post whose opening
    // has to start a conversation. The message pre-fills the WhatsApp chat.
    lead: z
      .object({
        label: z.string().min(10).max(48),
        message: z.string().min(30).max(280),
      })
      .strict()
      .optional(),
    faq: z
      .array(
        z.object({ q: z.string().min(10), a: z.string().min(30) }).strict(),
      )
      .min(2)
      .max(5),
    sources: z
      .array(
        z
          .object({
            title: z.string().min(5),
            url: z.url().refine((url) => url.startsWith('https://')),
            checkedAt: date,
          })
          .strict(),
      )
      .default([]),
  })
  .strict()
  .refine(
    (post) => post.updatedAt >= post.publishedAt,
    'updatedAt must not precede publishedAt',
  );

export type Heading = { id: string; text: string; depth: number };
export type BlogPost = z.infer<typeof schema> & {
  slug: string;
  messages?: { label: string; text: string }[];
  html: string;
  headings: Heading[];
  wordCount: number;
  readingMinutes: number;
};

export function blogBodyWithPlanPrices(html: string, prices: string | null) {
  return prices
    ? html.replace(/^<p>[\s\S]*?<\/p>/, (opening) => `${opening}\n<p>${escapeText(prices)}</p>`)
    : html;
}

export function renderMarkdown(markdown: string) {
  const headings: Heading[] = [];
  const ids = new Set<string>();
  const renderer = new Renderer();
  renderer.html = () => ''; // Markdown only: never execute raw HTML or MDX.
  renderer.heading = function ({ tokens, depth }) {
    if (depth === 1)
      throw new Error('Use H2/H3 in Markdown; the title supplies the only H1');
    const inline = this.parser.parseInline(tokens);
    const plain = decodeHTML(
      sanitizeHtml(inline, { allowedTags: [], allowedAttributes: {} }),
    );
    const base = `seccion-${
      plain
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'tema'
    }`;
    let id = base;
    let index = 2;
    while (ids.has(id)) id = `${base}-${index++}`;
    ids.add(id);
    headings.push({ id, text: plain, depth });
    return `<h${depth} id="${id}">${inline}</h${depth}>`;
  };
  const parser = new Marked({ renderer, gfm: true, async: false });
  const html = sanitizeHtml(parser.parse(markdown) as string, {
    allowedTags: [
      'p',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'a',
      'ul',
      'ol',
      'li',
      'strong',
      'em',
      'del',
      'blockquote',
      'pre',
      'code',
      'hr',
      'br',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
    ],
    allowedAttributes: {
      a: ['href', 'title'],
      h2: ['id'],
      h3: ['id'],
      h4: ['id'],
      h5: ['id'],
      h6: ['id'],
      ol: ['start'],
    },
    allowedSchemes: ['https', 'http', 'mailto'],
    allowProtocolRelative: false,
    transformTags: { table: () => ({ tagName: 'table', attribs: {} }) },
  })
    .replace(
      /<table>/g,
      '<div class="blog-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table>',
    )
    .replace(/<\/table>/g, '</table></div>');
  const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} });
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return {
    html,
    headings,
    wordCount,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 220)),
  };
}

export function parsePost(raw: string, filename: string): BlogPost {
  const postSlug = filename.replace(/\.md$/, '');
  if (
    !filename.endsWith('.md') ||
    !slugPattern.test(postSlug) ||
    ['editorial', 'tema', 'feed.xml'].includes(postSlug)
  ) {
    throw new Error(`Invalid or reserved Markdown filename: ${filename}`);
  }
  // Disable gray-matter's alternate executable frontmatter engines.
  if (!raw.startsWith('---\n') && !raw.startsWith('---\r\n'))
    throw new Error(`${filename}: YAML frontmatter required`);
  const { data, content } = matter(raw);
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`${filename}: ${result.error.message}`);
  const rendered = renderMarkdown(content);
  // Pick only plain, single-paragraph quotes right after an H3 in sanitized
  // HTML. The picker and the article share one editorial source.
  let messages: BlogPost['messages'];
  if (result.data.messageCount) {
    const example = /<h3 id="[^"]+">([^<]+)<\/h3>\s*<blockquote>\s*<p>([^<]+)<\/p>\s*<\/blockquote>/g;
    messages = Array.from(rendered.html.matchAll(example), ([, label, text]) => ({
      label: decodeHTML(label),
      text: decodeHTML(text),
    }));
    if (messages.length !== result.data.messageCount)
      throw new Error(`${filename}: expected ${result.data.messageCount} plain message examples, found ${messages.length}`);
  }
  if (result.data.showPlanPrices && !rendered.html.startsWith('<p>'))
    throw new Error(`${filename}: plan prices require an opening paragraph`);
  if (
    rendered.headings.filter((heading) => heading.depth === 2).length < 3 ||
    rendered.wordCount < 300
  ) {
    throw new Error(
      `${filename}: published guides need at least three H2 sections and 300 words`,
    );
  }
  if (result.data.category === 'alternativas' && !result.data.sources.length)
    throw new Error(`${filename}: comparisons require sources`);
  return { ...result.data, slug: postSlug, ...rendered, messages };
}

const postsDirectory = () => path.join(process.cwd(), 'content/blog');
const markdownFiles = (directory: string) =>
  readdirSync(directory).filter((file) => file.endsWith('.md'));
const readPost = (directory: string, file: string) =>
  parsePost(readFileSync(path.join(directory, file), 'utf8'), file);

// Both loaders use these rules, so they agree on what is published. A problem
// stops the strict loader; the runtime loader repairs the post and carries on.
function publish(
  posts: BlogPost[],
  today: string,
  onProblem: (message: string) => void,
) {
  const published = posts.filter(
    (post) => !post.draft && post.publishedAt <= today,
  );
  const available = new Set(published.map((post) => post.slug));
  return published
    .map((post) => {
      if (
        post.updatedAt > today ||
        post.sources.some((source) => source.checkedAt > today)
      )
        onProblem(`${post.slug}: future review date`);
      const related = [...new Set(post.related)].filter(
        (item) => item !== post.slug && available.has(item),
      );
      if (related.length !== post.related.length)
        onProblem(
          `${post.slug}: related links must name distinct published posts`,
        );
      return {
        ...post,
        related,
        updatedAt: post.updatedAt > today ? today : post.updatedAt,
      };
    })
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.slug.localeCompare(b.slug),
    );
}

// Every Markdown file, published or not. Throws on the first invalid one.
export function readAllPosts(directory = postsDirectory()) {
  return markdownFiles(directory).map((file) => readPost(directory, file));
}

// Strict: the build and scripts/check-content.ts rely on this throwing.
export function loadPosts(
  directory = postsDirectory(),
  now = new Date(),
): BlogPost[] {
  return publish(readAllPosts(directory), argentinaToday(now), (message) => {
    throw new Error(message);
  });
}

// For requests and ISR. A scheduled post goes live with no build behind it, so
// one bad post must not stop the other pages from rendering. A missing folder
// still throws: ISR then keeps the last good page instead of an empty blog.
export function loadPostsForRuntime(
  directory = postsDirectory(),
  now = new Date(),
  report: (message: string) => void = console.error,
): BlogPost[] {
  const posts = markdownFiles(directory).flatMap((file) => {
    try {
      return [readPost(directory, file)];
    } catch (error) {
      report(`Skipped ${file}: ${(error as Error).message}`);
      return [];
    }
  });
  return publish(posts, argentinaToday(now), report);
}

export function latestUpdate(posts: Pick<BlogPost, 'updatedAt'>[]) {
  return posts
    .map((post) => post.updatedAt)
    .sort()
    .at(-1);
}

export function formatBlogDate(value: string) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}
