describe('Ellipse annotation', function() {
  describe('auto', jasmine.fixtures('ellipse'));

  const rotated = window.helpers.rotated;

  it('should start the initial animation from the center', function() {
    const chart = window.acquireChart({
      type: 'scatter',
      options: {
        animation: {
          duration: 1000
        },
        scales: {
          x: {
            display: false,
            min: 0,
            max: 10
          },
          y: {
            display: false,
            min: 0,
            max: 10
          }
        },
        plugins: {
          annotation: {
            annotations: {
              ellipse: {
                type: 'ellipse',
                xMin: 1,
                xMax: 3,
                yMin: 1,
                yMax: 3,
                init: true,
                label: {
                  display: true,
                  content: ['first line', 'second line']
                }
              }
            }
          }
        }
      }
    });
    const [ellipse] = window.getAnnotationElements(chart);
    const center = ellipse.getProps(['centerX', 'centerY'], true);

    expect(center.centerX).not.toBe(center.centerY);
    expect(ellipse.width).toBe(0);
    expect(ellipse.height).toBe(0);
    expect(ellipse.centerX).toBe(center.centerX);
    expect(ellipse.centerY).toBe(center.centerY);
    expect(ellipse.label.width).toBe(0);
    expect(ellipse.label.height).toBe(0);
    expect(ellipse.label.x).toBe(center.centerX);
    expect(ellipse.label.y).toBe(center.centerY);
  });

  it('should not move the label when init does not set the size', function() {
    const chart = window.acquireChart({
      type: 'scatter',
      options: {
        animation: {
          duration: 1000
        },
        scales: {
          x: {
            display: false,
            min: 0,
            max: 10
          },
          y: {
            display: false,
            min: 0,
            max: 10
          }
        },
        plugins: {
          annotation: {
            annotations: {
              ellipse: {
                type: 'ellipse',
                xMin: 1,
                xMax: 3,
                yMin: 1,
                yMax: 3,
                init: () => ({centerY: 0}),
                label: {
                  display: true,
                  content: 'label'
                }
              }
            }
          }
        }
      }
    });
    const [ellipse] = window.getAnnotationElements(chart);

    expect(ellipse.centerY).toBe(0);
    expect(ellipse.label).toBeDefined();
    expect(ellipse.label.y).not.toBe(0);
  });

  it('should start the label from the center when init sets only the size', function() {
    const chart = window.acquireChart({
      type: 'scatter',
      options: {
        animation: {
          duration: 1000
        },
        scales: {
          x: {
            display: false,
            min: 0,
            max: 10
          },
          y: {
            display: false,
            min: 0,
            max: 10
          }
        },
        plugins: {
          annotation: {
            annotations: {
              ellipse: {
                type: 'ellipse',
                xMin: 1,
                xMax: 3,
                yMin: 1,
                yMax: 3,
                init: () => ({width: 0, height: 0}),
                label: {
                  display: true,
                  content: 'label'
                }
              }
            }
          }
        }
      }
    });
    const [ellipse] = window.getAnnotationElements(chart);
    const center = ellipse.getProps(['centerX', 'centerY'], true);

    expect(ellipse.width).toBe(0);
    expect(ellipse.height).toBe(0);
    expect(ellipse.label.x).toBe(center.centerX);
    expect(ellipse.label.y).toBe(center.centerY);
  });

  describe('inRange', function() {

    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'ellipse',
        xMin: 3,
        yMin: 4,
        xMax: 7,
        yMax: 5,
        borderWidth: 0,
        rotation
      };

      const chart = window.scatterChart(10, 10, {test: annotation});
      const element = window.getAnnotationElements(chart)[0];
      const center = element.getCenterPoint();
      const xRadius = element.width / 2;
      const yRadius = element.height / 2;

      it('should return true when point is inside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;

          for (const hitTolerance of [0, 5, 10, 20]) {
            const halfTolerance = hitTolerance / 2;
            element.options.hitTolerance = hitTolerance;

            for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
              const rad = angle / 180 * Math.PI;

              const {x, y} = rotated({
                x: center.x + Math.cos(rad) * (xRadius + halfBorder + halfTolerance),
                y: center.y + Math.sin(rad) * (yRadius + halfBorder + halfTolerance)
              }, center, rotation / 180 * Math.PI);

              expect(element.inRange(x, y)).withContext(`rotation: ${rotation}, angle: ${angle}, borderWidth: ${borderWidth}, hitTolerance: ${hitTolerance}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(true);
            }
          }
        }
      });

      it('should return false when point is outside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;

          for (const hitTolerance of [0, 5, 10, 20]) {
            const halfTolerance = hitTolerance / 2;
            element.options.hitTolerance = hitTolerance;

            for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
              const rad = angle / 180 * Math.PI;

              const {x, y} = rotated({
                x: center.x + Math.cos(rad) * (xRadius + halfBorder + halfTolerance + 1),
                y: center.y + Math.sin(rad) * (yRadius + halfBorder + halfTolerance + 1)
              }, center, rotation / 180 * Math.PI);

              expect(element.inRange(x, y)).withContext(`rotation: ${rotation}, angle: ${angle}, borderWidth: ${borderWidth}, hitTolerance: ${hitTolerance}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(false);
            }
          }
        }
      });
    }

    it('should refurn false for zero width/height ellipse', function() {
      const chart = window.scatterChart(10, 10, [
        {type: 'ellipse', xMin: 1, xMax: 1, yMin: 1, yMax: 1},
        {type: 'ellipse', xMin: 2, xMax: 3, yMin: 1, yMax: 1},
        {type: 'ellipse', xMin: 1, xMax: 1, yMin: 2, yMax: 3}
      ]);
      const elements = window.getAnnotationElements(chart);
      for (const element of elements) {
        expect(element.inRange(element.clientX, element.clientY)).toEqual(false);
      }
    });
  });

  describe('interaction', function() {

    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const outer = {
        type: 'ellipse',
        xMin: 3,
        xMax: 7,
        yMin: 3,
        yMax: 7,
        borderWidth: 0,
        rotation
      };
      const inner = {
        type: 'ellipse',
        xMin: 4.5,
        xMax: 6,
        yMin: 4.5,
        yMax: 6,
        borderWidth: 0,
        rotation
      };

      const chart = window.scatterChart(10, 10, {outer, inner});
      const elements = window.getAnnotationElements(chart);
      const visible = elements.filter(el => !el.skip && el.options.display);
      const interactionOpts = {};
      const outerEl = elements[0];
      const innerEl = elements[1];

      it('should return the right amount of annotation elements', function() {
        for (const interaction of window.interactionData) {
          const mode = interaction.mode;
          interactionOpts.mode = mode;
          for (const axis of Object.keys(interaction.axes)) {
            interactionOpts.axis = axis;
            [true, false].forEach(function(intersect) {
              interactionOpts.intersect = intersect;
              const elementsCounts = interaction.axes[axis].intersect[intersect];
              const points = [{x: outerEl.x, y: outerEl.y + outerEl.height / 2, el: outerEl},
                {x: innerEl.x, y: innerEl.y + innerEl.height / 2, el: innerEl},
                {x: innerEl.x + innerEl.width / 2, y: innerEl.y + innerEl.height / 2, el: innerEl},
                {x: innerEl.x2 + 1, y: innerEl.y2 - innerEl.height / 2, el: innerEl},
                {x: outerEl.x2 + 1, y: outerEl.y2 - outerEl.height / 2, el: outerEl},
                {x: outerEl.x + 1, y: outerEl.y - 1, el: outerEl}];

              for (let i = 0; i < points.length; i++) {
                const point = points[i];
                const elementsCount = elementsCounts[i];
                const {x, y} = rotated(point, point.el.getCenterPoint(), rotation / 180 * Math.PI);
                const els = window.getAnnotationInteractedElements(visible, {x, y}, interactionOpts, true);
                expect(els.length).withContext(`with rotation ${rotation}, interaction mode ${mode}, axis ${axis}, intersect ${intersect}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}`).toEqual(elementsCount);
              }
            });
          }
        }
      });
    }
  });

  describe('non-positive dimensions', function() {
    const createEllipse = (options) => {
      const chart = window.scatterChart(10, 10, {test: {type: 'ellipse', xMin: 2, xMax: 8, yMin: 2, yMax: 8, ...options}});
      return {ctx: chart.ctx, element: window.getAnnotationElements(chart)[0]};
    };

    it('should not throw when the size is negative', function() {
      for (const size of [{width: -10}, {height: -10}]) {
        const {ctx, element} = createEllipse();
        Object.assign(element, size);
        expect(() => element.draw(ctx)).not.toThrow();
      }
    });

    it('should draw the border when the size is zero', function() {
      for (const options of [{xMin: 5, xMax: 5}, {yMin: 5, yMax: 5}]) {
        const {ctx, element} = createEllipse(options);
        spyOn(ctx, 'stroke');
        element.draw(ctx);
        expect(ctx.stroke).toHaveBeenCalled();
      }
    });
  });
});
