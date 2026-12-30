import { Chart, ChartEvent } from 'chart.js';
import { AnnotationElement, AnnotationOptions, AnnotationPluginOptions, EventContext, InitContext, PartialEventContext } from '../index';

const handler = ({ chart, element, elements, id, type }: EventContext, event: ChartEvent): boolean => {
  const target: Chart = chart;
  const others: AnnotationElement[] = elements.filter((el: AnnotationElement) => el !== element);
  const key: string = id + type;
  return target.isPointInArea({ x: event.x || 0, y: event.y || 0 }) && others.length > 0 && key.length > 0;
};

const hook = ({ chart, element }: EventContext): void => chart.ctx.fillRect(element.x, element.y, element.width, element.height);

const scriptable = ({ chart, element, elements, id, type }: PartialEventContext): number => {
  const width: number = chart.width;
  const x: number | undefined = element && element.x;
  const others: AnnotationElement[] | undefined = elements;
  const key: string | undefined = id || type;
  return width + (x || 0) + (others ? others.length : 0) + (key ? key.length : 0);
};

const init = ({ chart, properties, options }: InitContext) => ({
  x: chart.width,
  y: properties.y,
  options: options as AnnotationOptions
});

export const annotations: Record<string, AnnotationOptions> = {
  box: { type: 'box', enter: handler, leave: handler, click: handler, beforeDraw: hook, afterDraw: hook, borderWidth: scriptable, init },
  doughnutLabel: { type: 'doughnutLabel', content: 'test', enter: handler, leave: handler, click: handler, spacing: scriptable, init },
  line: { type: 'line', borderWidth: (ctx, options) => options.type === 'line' ? 1 : 2, init: true },
  point: { type: 'point', init: () => undefined }
};

export const plugin: AnnotationPluginOptions = {
  animations: {
    numbers: {
      properties: ['x', 'y'],
      type: 'number'
    }
  },
  annotations,
  clip: true,
  common: {
    drawTime: 'afterDraw'
  },
  interaction: {
    mode: 'nearest',
    axis: 'xy',
    intersect: true,
    includeInvisible: false
  },
  enter: handler,
  leave: handler,
  click: handler,
  beforeDraw: hook,
  afterDraw: hook
};
