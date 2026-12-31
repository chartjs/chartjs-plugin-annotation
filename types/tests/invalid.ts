import { AnnotationOptions, ArrowHeadOptions, BoxAnnotationOptions, CalloutOptions, DoughnutLabelAnnotationOptions, EllipseAnnotationOptions, LabelAnnotationOptions, LineAnnotationOptions, PointAnnotationOptions, PolygonAnnotationOptions } from '../index';

type Rejects<T, V> = [V] extends [T] ? false : true;

export const type: Rejects<AnnotationOptions, {type: 'circle'}> = true;
export const content: Rejects<AnnotationOptions, {type: 'label'}> = true;
export const borderWidth: Rejects<BoxAnnotationOptions['borderWidth'], string> = true;
export const borderWidthUndefined: Rejects<BoxAnnotationOptions['borderWidth'], () => undefined> = true;
export const xMin: Rejects<BoxAnnotationOptions['xMin'], boolean> = true;
export const clip: Rejects<BoxAnnotationOptions['clip'], string> = true;
export const drawTime: Rejects<BoxAnnotationOptions['drawTime'], 'afterUpdate'> = true;
export const position: Rejects<LabelAnnotationOptions['position'], 'left'> = true;
export const rotationOrigin: Rejects<LabelAnnotationOptions['rotationOrigin'], 'left'> = true;
export const textAlign: Rejects<LabelAnnotationOptions['textAlign'], 'middle'> = true;
export const calloutPosition: Rejects<CalloutOptions['position'], 'center'> = true;
export const arrowHeads: Rejects<LineAnnotationOptions['arrowHeads'], () => number> = true;
export const arrowLength: Rejects<ArrowHeadOptions['length'], string> = true;
export const radius: Rejects<PointAnnotationOptions['radius'], string> = true;
export const sides: Rejects<PolygonAnnotationOptions['sides'], string> = true;
export const autoFit: Rejects<DoughnutLabelAnnotationOptions['autoFit'], string> = true;
export const textWrap: Rejects<NonNullable<BoxAnnotationOptions['label']>['textWrap'], string> = true;
export const ellipseTextWrap: Rejects<keyof NonNullable<EllipseAnnotationOptions['label']>, 'textWrap'> = true;
