import type {MarkdownRenderer} from 'vitepress';

const CHART_EDITOR = / chart-editor( |$)/;

export function chartEditor(md: MarkdownRenderer): void {
  const fence = md.renderer.rules.fence!;

  md.renderer.rules.fence = (...args) => {
    const [tokens, idx] = args;
    const token = tokens[idx];

    if (!CHART_EDITOR.test(token.info.trim())) {
      return fence(...args);
    }

    const code = JSON.stringify(token.content).replace(/'/g, '&#39;');
    return `<ChartEditor :code='${code}' />`;
  };
}
