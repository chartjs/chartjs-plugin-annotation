import {defaults} from 'chart.js';
import {isFunction, merge, resolveObjectKey} from 'chart.js/helpers';
import BoxAnnotation from './box';
import DoughnutLabelAnnotation from './doughnutLabel';
import LineAnnotation from './line';
import EllipseAnnotation from './ellipse';
import LabelAnnotation from './label';
import PointAnnotation from './point';
import PolygonAnnotation from './polygon';

export const annotationTypes = {
  box: BoxAnnotation,
  doughnutLabel: DoughnutLabelAnnotation,
  ellipse: EllipseAnnotation,
  label: LabelAnnotation,
  line: LineAnnotation,
  point: PointAnnotation,
  polygon: PolygonAnnotation
};

export {
  BoxAnnotation,
  DoughnutLabelAnnotation,
  EllipseAnnotation,
  LabelAnnotation,
  LineAnnotation,
  PointAnnotation,
  PolygonAnnotation
};

/**
 * Register fallback for annotation elements
 * For example lineAnnotation options would be looked through:
 * - the annotation object (options.plugins.annotation.annotations[id])
 * - element options (options.elements.lineAnnotation)
 * - element defaults (defaults.elements.lineAnnotation)
 * - annotation plugin defaults (defaults.plugins.annotation, this is what we are registering here)
 */
export const elementFallbacks = {};
Object.values(annotationTypes).forEach(type => {
  type.descriptors = {...type.descriptors, _fallback: 'plugins.annotation.common'};

  // ESM and CommonJS can have separate registries. Resolve missing element
  // defaults through the plugin without registering classes in another Chart.
  const fallback = merge({}, [type.defaults, type.descriptors]);
  for (const [name, route] of Object.entries(type.defaultRoutes)) {
    fallback[name] = (ctx, options) => {
      const hostDefaults = ctx && ctx.chart && ctx.chart.constructor.defaults;
      const value = resolveObjectKey(hostDefaults || defaults, route);
      return hostDefaults && isFunction(value) ? value(ctx, options) : value;
    };
  }
  elementFallbacks[type.id] = fallback;
});
