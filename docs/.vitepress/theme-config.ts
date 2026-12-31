import type {DefaultTheme} from 'vitepress';

export interface ChartjsThemeConfig extends DefaultTheme.Config {
  source: {
    repo: string
    branch: string
    dir: string
  }
}
