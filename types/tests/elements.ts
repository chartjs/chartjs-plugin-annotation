import { Chart } from 'chart.js';
import Annotation, { AnnotationBoxModel, AnnotationElement, AnnotationOptions } from '../index';

Chart.defaults.elements.boxAnnotation.borderRadius = 5;
Chart.defaults.elements.doughnutLabelAnnotation.spacing = 5;
Chart.defaults.elements.ellipseAnnotation.rotation = 45;
Chart.defaults.elements.labelAnnotation.textAlign = 'start';
Chart.defaults.elements.lineAnnotation.curve = true;
Chart.defaults.elements.pointAnnotation.radius = 5;
Chart.defaults.elements.polygonAnnotation.sides = 5;

export const read = (chart: Chart): AnnotationOptions[] => Annotation.getAnnotations(chart).map((element: AnnotationElement) => {
  const { x, y, x2, y2, centerX, centerY, width, height, radius, bx, by }: AnnotationBoxModel = element;
  const required: number[] = [x, y, x2, y2, centerX, centerY, width, height];
  const optional: (number | undefined)[] = [radius, bx, by];
  const label: AnnotationElement | undefined = element.label;
  const elements: AnnotationElement[] | undefined = element.elements;
  return required.length && optional.length && label && elements ? label.options : element.options;
});
