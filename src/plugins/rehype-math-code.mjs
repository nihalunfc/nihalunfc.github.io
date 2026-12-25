// LaTeX in Markdown, rendered at build time with KaTeX (no script in the browser).
// Inline maths is written as a code span that starts and ends with $:   `$S = k_B n \ln x$`
// Display maths is a fenced block with the language "math":            ```math ... ```
// Code spans keep backslashes and asterisks as typed, so TeX needs no Markdown escaping, and pages
// without such spans are untouched (a plain "$20" in prose stays text). The page loads
// /assets/katex/katex.min.css when its source contains maths (see src/pages/n-prime/[page].astro).
import katex from 'katex';

const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
const render = (tex, displayMode) => katex.renderToString(tex, { displayMode, throwOnError: true, output: 'htmlAndMathml', strict: 'ignore' });

export default function rehypeMathCode() {
  return (tree, file) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== 'element') return child;
        // ```math  ->  <pre><code class="language-math">
        if (child.tagName === 'pre' && child.children?.[0]?.tagName === 'code') {
          const cls = [].concat(child.children[0].properties?.className || []);
          if (cls.includes('language-math')) {
            return { type: 'raw', value: `<div class="math-display">${render(text(child.children[0]).trim(), true)}</div>` };
          }
        }
        if (child.tagName === 'code') {
          const t = text(child);
          if (t.length > 2 && t.startsWith('$') && t.endsWith('$')) return { type: 'raw', value: render(t.slice(1, -1), false) };
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
