import { Chart } from 'chart.js';
import Annotation from '../index';

Chart.register(Annotation);
Chart.unregister(Annotation);

const chart = new Chart('id', {
  type: 'bar',
  data: {
    labels: [],
    datasets: [{
      data: []
    }]
  },
  options: {
    plugins: {
      annotation: {
        clip: false,
        interaction: {
          mode: 'nearest',
          axis: 'xy',
          intersect: true
        },
        common: {
          drawTime: 'afterDraw',
          borderColor: 'red',
          label: {
            display: true,
            font: (ctx) => ({ size: 10 })
          }
        },
        annotations: [{
          type: 'line',
          borderCapStyle: 'round',
          drawTime: 1,
          scaleID: () => undefined,
          value: () => undefined,
          endValue: () => undefined,
          controlPoint: {
            x: () => undefined
          },
          arrowHeads: {
            backgroundColor: () => undefined,
            start: {
              backgroundColor: () => undefined
            }
          },
          label: {
            content: ['test', 'multiple'],
            font: {
              size: 10
            }
          }
        }, {
          type: 'label',
          content: 'test',
          xValue: () => undefined,
          yValue: () => undefined,
          width: () => undefined,
          height: () => undefined,
          opacity: () => undefined,
          textStrokeColor: () => undefined
        }, {
          type: 'box',
          xMin: () => undefined,
          xMax: () => undefined,
          xScaleID: () => undefined,
          yMin: () => undefined,
          yMax: () => undefined,
          yScaleID: () => undefined,
          backgroundColor: 'red',
          borderColor: (ctx, options) => options.type === 'box' ? 'red' : 'green',
          label: {
            content: 'test',
            textWrap: true
          }
        }
        ]
      }
    }
  },
  plugins: [Annotation]
});

const elements = Annotation.getAnnotations(chart);
