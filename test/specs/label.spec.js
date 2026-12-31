describe('Label annotation', function() {
  describe('auto', jasmine.fixtures('label'));

  const rotated = window.helpers.rotated;

  describe('inRange', function() {
    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'label',
        id: 'test',
        xValue: 5,
        yValue: 5,
        content: 'This is my text',
        position: 'center',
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

  describe('inRange', function() {
    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'label',
        id: 'test',
        xValue: 5,
        yValue: 5,
        content: 'This is my text',
        position: 'center',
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
          for (const x of [element.x - halfBorder - halfTolerance, element.x + element.width / 2, element.x2 + halfBorder + halfTolerance]) {
            for (const y of [element.y - halfBorder - halfTolerance, element.y + element.height / 2, element.y2 + halfBorder + halfTolerance]) {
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

  describe('rotationOrigin', function() {
    const createLabel = (options) => {
      const chart = window.scatterChart(10, 10, {test: {type: 'label', xValue: 5, yValue: 5, content: 'This is my text', ...options}});
      return window.getAnnotationElements(chart)[0];
    };
    const origins = [
      {rotationOrigin: 'start', x: 0, y: 0},
      {rotationOrigin: 'center', x: 0.5, y: 0.5},
      {rotationOrigin: 'end', x: 1, y: 1},
      {rotationOrigin: '25%', x: 0.25, y: 0.25},
      {rotationOrigin: {x: 'start'}, x: 0, y: 0.5},
      {rotationOrigin: {y: 'end'}, x: 0.5, y: 1},
      {rotationOrigin: {x: 'end', y: '10%'}, x: 1, y: 0.1}
    ];

    for (const {rotationOrigin, x, y} of origins) {
      for (const rotation of [0, 45, 90, 180, 270, -30]) {
        const context = `rotationOrigin ${JSON.stringify(rotationOrigin)}, rotation ${rotation}`;

        it(`should keep the origin fixed, ${context}`, function() {
          const base = createLabel({borderWidth: 2, xAdjust: 20, yAdjust: -10});
          const element = createLabel({borderWidth: 2, xAdjust: 20, yAdjust: -10, rotation, rotationOrigin});
          const point = rotated({x: element.x + element.width * x, y: element.y + element.height * y}, element.getCenterPoint(), rotation / 180 * Math.PI);
          expect(point.x).toBeCloseTo(base.x + base.width * x);
          expect(point.y).toBeCloseTo(base.y + base.height * y);
          expect(element.x2 - element.x).toBeCloseTo(base.width);
          expect(element.y2 - element.y).toBeCloseTo(base.height);
          expect(element.centerX).toBeCloseTo((element.x + element.x2) / 2);
          expect(element.centerY).toBeCloseTo((element.y + element.y2) / 2);
          expect(element.pointX).toBe(base.pointX);
          expect(element.pointY).toBe(base.pointY);
        });
      }
    }

    it('should not move the label by default', function() {
      const props = ['x', 'y', 'x2', 'y2', 'width', 'height', 'centerX', 'centerY'];
      const base = createLabel();
      for (const options of [{rotation: 45}, {rotation: 45, rotationOrigin: undefined}, {rotation: null, rotationOrigin: 'start'}, {rotation: () => undefined, rotationOrigin: 'start'}]) {
        const element = createLabel(options);
        for (const prop of props) {
          expect(element[prop]).withContext(prop).toBe(base[prop]);
        }
      }
    });

    it('should pass the final center of the label to the init callback', function() {
      const init = jasmine.createSpy('init');
      const base = createLabel();
      const element = createLabel({rotation: 90, rotationOrigin: 'start', init});
      const {properties} = init.calls.mostRecent().args[0];
      expect(properties.centerX).toBe(element.centerX);
      expect(properties.centerY).toBe(element.centerY);
      expect(properties.centerX).not.toBeCloseTo(base.centerX);
      expect(properties.centerY).not.toBeCloseTo(base.centerY);
    });

    it('should detect the events on the rotated label', function() {
      const base = createLabel();
      const element = createLabel({rotation: 90, rotationOrigin: 'start'});
      expect(element.inRange(base.x - base.height / 2, base.y + base.width / 2)).toBe(true);
      expect(element.inRange(base.x - base.height / 2, base.y + base.width - 1)).toBe(true);
      expect(element.inRange(base.x - base.height / 2, base.y + base.width + 1)).toBe(false);
      expect(element.inRange(base.centerX, base.centerY)).toBe(false);
    });
  });

  describe('interaction', function() {
    const outer = {
      type: 'label',
      xMin: 2,
      xMax: 8,
      yMin: 2,
      yMax: 8,
      content: ['outer label row 1', 'outer label row 2', 'outer label row 3'],
      backgroundColor: 'transparent',
      borderWidth: 0
    };
    const inner = {
      type: 'label',
      xMin: 4,
      xMax: 6,
      yMin: 4,
      yMax: 6,
      content: ['inner label 1', 'inner label 2'],
      backgroundColor: 'transparent',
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
              {x: innerEl.x + innerEl.width + 1, y: innerEl.y + innerEl.height / 2},
              {x: outerEl.x + outerEl.width + 1, y: outerEl.y + outerEl.height / 2},
              {x: outerEl.x + 1, y: outerEl.y - 1}];

            for (let i = 0; i < points.length; i++) {
              const point = points[i];
              const elementsCount = elementsCounts[i];
              const els = window.getAnnotationInteractedElements(visible, point, interactionOpts);
              expect(els.length).withContext(`with interaction mode ${mode}, axis ${axis}, intersect ${intersect}, {x: ${point.x.toFixed(1)}, y: ${point.y.toFixed(1)}`).toEqual(elementsCount);
            }
          });
        }
      }
    });
  });
});
