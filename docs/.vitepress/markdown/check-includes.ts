import type {MarkdownRenderer} from 'vitepress';

const INCLUDE = /<!--\s*@include:\s*(.*?)\s*-->/;

export function checkIncludes(md: MarkdownRenderer): void {
  md.core.ruler.push('check-includes', ({tokens, env}) => {
    for (const {type, content} of tokens) {
      const missing = type === 'html_block' && INCLUDE.exec(content);
      if (missing) {
        throw new Error(`Included file not found in ${env.relativePath}: ${missing[1]}`);
      }
    }
  });
}
