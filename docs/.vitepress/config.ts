import {defineConfigWithTheme} from 'vitepress';
import typedocSidebar from '../api/typedoc-sidebar.json';
import {version} from './docs-version.json';
import {chartEditor} from './markdown/chart-editor';
import {checkIncludes} from './markdown/check-includes';
import type {ChartjsThemeConfig} from './theme-config';
import {versionsNav} from './versions';

const repo = 'chartjs/chartjs-plugin-annotation';
const base = `/chartjs-plugin-annotation/${version}/`;

export default defineConfigWithTheme<ChartjsThemeConfig>({
  appearance: false,
  base,
  description: 'Annotations for Chart.js',
  head: [['link', {rel: 'icon', href: `${base}favicon.png`}]],
  lastUpdated: true,
  outDir: '../dist/docs',
  title: 'chartjs-plugin-annotation',

  markdown: {
    config(md) {
      chartEditor(md);
      checkIncludes(md);
    }
  },

  transformPageData(pageData) {
    if (pageData.relativePath.startsWith('api/')) {
      pageData.frontmatter.editLink = false;
    }
  },

  themeConfig: {
    logo: '/favicon.png',

    footer: {
      message: 'MIT Licensed',
      copyright: 'Copyright © 2016-present chartjs-plugin-annotation contributors'
    },
    source: {
      repo,
      branch: 'master',
      dir: 'docs'
    },

    editLink: {
      pattern: `https://github.com/${repo}/edit/master/docs/:path`
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      {icon: 'github', link: `https://github.com/${repo}`}
    ],

    nav: [
      {text: 'Home', link: '/'},
      {text: 'Guide', link: '/guide/'},
      {text: 'API', link: '/api/'},
      {text: 'Samples', link: '/samples/intro'},
      {
        text: 'Ecosystem',
        items: [{text: 'Awesome', link: 'https://github.com/chartjs/awesome'}]
      },
      await versionsNav(version)
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            {text: 'Getting Started', link: '/guide/'},
            {text: 'Integration', link: '/guide/integration'},
            {text: 'Usage', link: '/guide/usage'},
            {text: 'Options', link: '/guide/options'},
            {text: 'Configuration', link: '/guide/configuration'}
          ]
        },
        {
          text: 'Annotations',
          items: [
            {text: 'Box Annotations', link: '/guide/types/box'},
            {text: 'Ellipse Annotations', link: '/guide/types/ellipse'},
            {text: 'Label Annotations', link: '/guide/types/label'},
            {text: 'Line Annotations', link: '/guide/types/line'},
            {text: 'Point Annotations', link: '/guide/types/point'},
            {text: 'Polygon Annotations', link: '/guide/types/polygon'},
            {text: 'Doughnut Label Annotations', link: '/guide/types/doughnutLabel'}
          ]
        },
        {text: 'Developers', link: '/guide/developers'},
        {
          text: 'Migration',
          collapsed: true,
          items: [
            {text: '3.x Migration Guide', link: '/guide/migrationV3'},
            {text: '2.x Migration Guide', link: '/guide/migrationV2'},
            {text: '1.x Migration Guide', link: '/guide/migrationV1'}
          ]
        }
      ],
      '/samples/': [
        {text: 'Intro', link: '/samples/intro'},
        {
          text: 'Box annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/box/basic'},
            {text: 'Yearly quarters', link: '/samples/box/quarters'},
            {text: 'Disclosure', link: '/samples/box/disclosure'},
            {text: 'Using canvas as labels', link: '/samples/box/canvas'},
            {text: 'Using images as labels', link: '/samples/box/image'},
            {text: 'Initial animations', link: '/samples/box/initAnim'},
            {text: 'Magic quadrant', link: '/samples/box/gradient'}
          ]
        },
        {
          text: 'Ellipse annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/ellipse/basic'},
            {text: 'Rotation', link: '/samples/ellipse/rotation'},
            {text: 'Labeling', link: '/samples/ellipse/label'},
            {text: 'Using images as labels', link: '/samples/ellipse/image'}
          ]
        },
        {
          text: 'Label annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/label/basic'},
            {text: 'Point', link: '/samples/label/point'},
            {text: 'Callout', link: '/samples/label/callout'},
            {text: 'Using canvas as content', link: '/samples/label/canvas'},
            {text: 'Using images as content', link: '/samples/label/image'},
            {text: 'Inner chart', link: '/samples/label/innerChart'},
            {text: 'Lower and upper bounds labels', link: '/samples/label/lowerUpper'},
            {text: 'Fonts and colors', link: '/samples/label/fontsColors'},
            {text: 'Auto scaling', link: '/samples/label/autoscaling'}
          ]
        },
        {
          text: 'Line annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/line/basic'},
            {text: 'Curve', link: '/samples/line/curve'},
            {text: 'Lower and upper bounds', link: '/samples/line/lowerUpper'},
            {text: 'Limited lines', link: '/samples/line/limited'},
            {text: 'Average', link: '/samples/line/average'},
            {text: 'Standard deviation', link: '/samples/line/standardDeviation'},
            {text: 'Callout', link: '/samples/line/callout'},
            {text: 'Line visibility', link: '/samples/line/visibility'},
            {text: 'Label visibility', link: '/samples/line/labelVisibility'},
            {text: 'Label spacing', link: '/samples/line/labelSpacing'},
            {text: 'Using canvas as labels', link: '/samples/line/canvas'},
            {text: 'Using images as labels', link: '/samples/line/image'},
            {text: 'Annotating dataset bars', link: '/samples/line/datasetBars'},
            {text: 'Animation', link: '/samples/line/animation'},
            {text: 'Outside of chart', link: '/samples/line/hook'}
          ]
        },
        {
          text: 'Point annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/point/basic'},
            {text: 'Combined annotations', link: '/samples/point/combined'},
            {text: 'Points outside of chart area', link: '/samples/point/outsideChartArea'},
            {text: 'Shadow', link: '/samples/point/shadow'},
            {text: 'Initial animations', link: '/samples/point/initAnim'}
          ]
        },
        {
          text: 'Polygon annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/polygon/basic'},
            {text: 'Stop', link: '/samples/polygon/stop'},
            {text: 'Polygons outside of chart area', link: '/samples/polygon/outsideChartArea'},
            {text: 'Shadow', link: '/samples/polygon/shadow'}
          ]
        },
        {
          text: 'Doughnut label annotations',
          collapsed: true,
          items: [
            {text: 'Basic', link: '/samples/doughnutLabel/basic'},
            {text: 'Using canvas as content', link: '/samples/doughnutLabel/canvas'},
            {text: 'Using images as content', link: '/samples/doughnutLabel/image'},
            {text: 'Single gauge', link: '/samples/doughnutLabel/gauge'},
            {text: 'Filling background', link: '/samples/doughnutLabel/background'}
          ]
        },
        {
          text: 'Charts',
          collapsed: true,
          items: [
            {text: 'Bar Chart', link: '/samples/charts/bar'},
            {text: 'Line Chart', link: '/samples/charts/line'}
          ]
        },
        {
          text: 'Interaction',
          collapsed: true,
          items: [
            {text: 'Interaction', link: '/samples/interaction/interaction'},
            {text: 'Dragging annotations', link: '/samples/interaction/dragging'},
            {text: 'Selecting annotations', link: '/samples/interaction/selection'},
            {text: 'Cartesian plane', link: '/samples/interaction/cartesianplane'}
          ]
        },
        {text: 'Utils', link: '/samples/utils'}
      ],
      '/api/': [{text: 'API', link: '/api/'}, ...typedocSidebar]
    }
  }
});
