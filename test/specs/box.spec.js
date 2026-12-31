describe('Box annotation', function() {
  describe('auto', jasmine.fixtures('box'));

  describe('non-positive dimensions', function() {
    const createBox = (options) => {
      const chart = window.scatterChart(10, 10, {test: {type: 'box', xMin: 2, xMax: 8, yMin: 2, yMax: 8, ...options}});
      return {ctx: chart.ctx, element: window.getAnnotationElements(chart)[0]};
    };

    it('should not throw when the size is negative', function() {
      for (const size of [{width: -10}, {height: -10}]) {
        const {ctx, element} = createBox();
        Object.assign(element, size);
        expect(() => element.draw(ctx)).not.toThrow();
      }
    });

    it('should draw the border when the size is zero', function() {
      for (const options of [{xMin: 5, xMax: 5}, {yMin: 5, yMax: 5}]) {
        const {ctx, element} = createBox(options);
        spyOn(ctx, 'stroke');
        element.draw(ctx);
        expect(ctx.stroke).toHaveBeenCalled();
      }
    });
  });

  describe('inRange', function() {
    const rotated = window.helpers.rotated;

    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'box',
        xMin: 2,
        yMin: 4,
        xMax: 8,
        yMax: 6,
        borderWidth: 0,
        rotation
      };

      const chart = window.scatterChart(10, 10, {test: annotation});
      const element = window.getAnnotationElements(chart)[0];
      const center = element.getCenterPoint();

      it('should return true inside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;

          for (const x of [element.x - halfBorder, element.x + element.width / 2, element.x2 + halfBorder]) {
            for (const y of [element.y - halfBorder, element.y + element.height / 2, element.y2 + halfBorder]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(true);
            }
          }
        }
      });

      it('should return false outside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;

          for (const x of [element.x - halfBorder - 1, element.x2 + halfBorder + 1]) {
            for (const y of [element.y, element.y + element.height / 2, element.y2]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(false);
            }
          }
          for (const x of [element.x, element.x + element.width / 2, element.x2]) {
            for (const y of [element.y - halfBorder - 1, element.y2 + halfBorder + 1]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(false);
            }
          }
        }
      });
    }
  });

  describe('inRange with hit tolerance', function() {
    const rotated = window.helpers.rotated;

    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'box',
        xMin: 2,
        yMin: 4,
        xMax: 8,
        yMax: 6,
        borderWidth: 0,
        hitTolerance: 10,
        rotation
      };

      const chart = window.scatterChart(10, 10, {test: annotation});
      const element = window.getAnnotationElements(chart)[0];
      const center = element.getCenterPoint();

      it('should return true inside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const halfTolerance = element.options.hitTolerance / 2;
          for (const x of [element.x - halfBorder - halfTolerance, element.x2 + halfBorder + halfTolerance]) {
            for (const y of [element.y - halfBorder - halfTolerance, element.y2 + halfBorder + halfTolerance]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(true);
            }
          }
        }
      });

      it('should return false outside element', function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const halfTolerance = element.options.hitTolerance / 2;

          for (const x of [element.x - halfBorder - halfTolerance - 1, element.x2 + halfBorder + halfTolerance + 1]) {
            for (const y of [element.y, element.y + element.height / 2, element.y2]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(false);
            }
          }
          for (const x of [element.x, element.x + element.width / 2, element.x2]) {
            for (const y of [element.y - halfBorder - halfTolerance - 1, element.y2 + halfBorder + halfTolerance + 1]) {
              const point = rotated({x, y}, center, rotation / 180 * Math.PI);
              expect(element.inRange(point.x, point.y)).toEqual(false);
            }
          }
        }
      });
    }
  });

  describe('scriptable options', function() {
    it('element should have dimensions when backgroundColor is resolved', function(done) {
      window.scatterChart(8, 8, {
        test: {
          type: 'box',
          xMin: 1,
          yMin: 1,
          xMax: 7,
          yMax: 4,
          backgroundColor(ctx) {
            expect(ctx.element.x).toBe(64);
            expect(ctx.element.y).toBe(256);
            expect(ctx.element.x2).toBe(448);
            expect(ctx.element.y2).toBe(448);
            expect(ctx.element.width).toBe(384);
            expect(ctx.element.height).toBe(192);
            done();
          }
        }
      });
    });
  });

  describe('interaction', function() {
    const outer = {
      type: 'box',
      xMin: 2,
      xMax: 8,
      yMin: 2,
      yMax: 8,
      borderWidth: 0
    };
    const inner = {
      type: 'box',
      xMin: 4.5,
      xMax: 6,
      yMin: 4.5,
      yMax: 6,
      borderWidth: 0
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
            const points = [{x: outerEl.x, y: outerEl.y + outerEl.height / 2},
              {x: innerEl.x, y: innerEl.y + innerEl.height / 2},
              {x: innerEl.x + innerEl.width / 2, y: innerEl.y + innerEl.height / 2},
              {x: innerEl.x2 + 1, y: innerEl.y2 - innerEl.height / 2},
              {x: outerEl.x2 + 1, y: outerEl.y2 - outerEl.height / 2},
              {x: outerEl.x + 1, y: outerEl.y - 1}];

            for (let i = 0; i < points.length; i++) {
              const point = points[i];
              const elementsCount = elementsCounts[i];
              const els = window.getAnnotationInteractedElements(visible, point, interactionOpts);
              expect(els.length).withContext(`with interaction mode ${mode}, axis ${axis}, intersect ${intersect}, {x: ${point.x.toFixed(1)}, y: ${point.y.toFixed(1)}}`).toEqual(elementsCount);
            }
          });
        }
      }
    });
  });

  it('should not move the label when init sets only the center', function() {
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
              box: {
                type: 'box',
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
    const [box] = window.getAnnotationElements(chart);

    expect(box.label).toBeDefined();
    expect(box.label.y).not.toBe(0);
  });
});
