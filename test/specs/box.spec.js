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

  describe('label', function() {
    const font = {size: 20};

    const createLabels = function(labels, {width = 200, borderWidth = 0} = {}) {
      const annotations = labels.map((label, index) => ({
        type: 'box',
        yMin: index,
        yMax: index + 1,
        borderWidth,
        label: {
          display: true,
          font,
          padding: 0,
          ...label
        }
      }));
      const chart = window.acquireChart({
        type: 'scatter',
        options: {
          animation: false,
          scales: {
            x: {display: false, min: 0, max: 10},
            y: {display: false, min: 0, max: 10}
          },
          plugins: {
            legend: false,
            annotation: {annotations}
          }
        }
      }, {canvas: {width, height: 400}});
      return window.getAnnotationElements(chart).map(element => element.label);
    };

    const measure = function(text) {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = window.Chart.helpers.toFont({...font, weight: 'bold'}).string;
      return Math.ceil(ctx.measureText(text).width);
    };

    const getDrawnLines = function(label) {
      const lines = [];
      const ctx = document.createElement('canvas').getContext('2d');
      spyOn(ctx, 'fillText').and.callFake(text => lines.push({text, color: ctx.fillStyle}));
      label.draw(ctx);
      return lines;
    };

    const getDrawnTexts = (label) => getDrawnLines(label).map(({text}) => text);

    const getDrawnColors = (label) => getDrawnLines(label).map(({color}) => color);

    const wrap = (content, options, chartOptions) => getDrawnTexts(createLabels([{content, textWrap: true, ...options}], chartOptions)[0]);

    it('should not wrap when the text fits', function() {
      expect(wrap('one two three', {}, {width: measure('one two three')})).toEqual(['one two three']);
    });

    it('should fill the available width before wrapping', function() {
      expect(wrap('one two three four', {}, {width: measure('one two three')})).toEqual(['one two three', 'four']);
    });

    it('should not add empty lines', function() {
      const width = measure('one two');
      expect(wrap('Supercalifragilistic one', {}, {width})).toEqual(['Supercalifragilistic', 'one']);
      expect(wrap('one two ', {}, {width})).toEqual(['one two']);
      expect(wrap('one Supercalifragilistic ', {}, {width})).toEqual(['one', 'Supercalifragilistic']);
    });

    it('should not wrap on non-breaking spaces', function() {
      expect(wrap('one 10\u00a0000', {}, {width: measure('one 10')})).toEqual(['one', '10\u00a0000']);
    });

    it('should wrap the current content and font when it is drawn again', function() {
      const [label] = createLabels([{content: 'one two three', textWrap: true}], {width: measure('one two three')});
      expect(getDrawnTexts(label)).toEqual(['one two three']);
      label.options.font = {size: 24};
      expect(getDrawnTexts(label)).toEqual(['one two', 'three']);
      label.options.content = 'changed';
      expect(getDrawnTexts(label)).toEqual(['changed']);
    });

    it('should wrap on new lines', function() {
      expect(wrap('one\ntwo\r\n\nthree')).toEqual(['one', 'two', '', 'three']);
      expect(wrap(['one\ntwo', 3])).toEqual(['one', 'two', '3']);
    });

    it('should take padding, stroke and border into account', function() {
      const width = measure('one two three');
      for (const [options, borderWidth] of [[{padding: 1}, 0], [{textStrokeWidth: 2}, 0], [{}, 2]]) {
        expect(wrap('one two three', options, {width, borderWidth})).toEqual(['one two', 'three']);
        expect(wrap('one two three', options, {width: width + 2, borderWidth})).toEqual(['one two three']);
      }
    });

    it('should add the stroke to the size of a wrapped label', function() {
      const labels = createLabels([0, 4].map(textStrokeWidth => ({content: 'one two', textWrap: true, textStrokeWidth})), {width: measure('one')});
      expect(labels.map(getDrawnTexts)).toEqual([['one', 'two'], ['one', 'two']]);
      expect(labels[1].width).toBeCloseTo(labels[0].width + 4);
      expect(labels[1].height).toBeCloseTo(labels[0].height + 4);
    });

    it('should keep the size of canvas content', function() {
      const content = document.createElement('canvas');
      content.width = 50;
      content.height = 40;
      const [label] = createLabels([{content, textWrap: true}]);
      expect(label.width).toBe(50);
      expect(label.height).toBe(40);
    });

    it('should not share colors between labels with the same content', function() {
      const labels = createLabels([
        {content: 'Title', textWrap: true, color: '#ff0000'},
        {content: 'Title', textWrap: true, color: '#00ff00'},
        {content: 'Title', color: '#0000ff'}
      ]);
      expect(labels.map(getDrawnColors)).toEqual([['#ff0000'], ['#00ff00'], ['#0000ff']]);
    });

    it('should apply the colors of the original lines to the wrapped ones', function() {
      const [label] = createLabels([{content: ['one two', 'three'], textWrap: true, color: ['#ff0000', '#00ff00']}], {width: measure('one')});
      expect(getDrawnTexts(label)).toEqual(['one', 'two', 'three']);
      expect(getDrawnColors(label)).toEqual(['#ff0000', '#ff0000', '#00ff00']);
    });

    it('should not share the size between labels with different lines, line height or stroke', function() {
      const [multiple, single, high, stroke] = createLabels([
        {content: ['a', 'b'], font: {size: 20, lineHeight: 1}},
        {content: 'a,b', font: {size: 20, lineHeight: 1}},
        {content: 'a,b', font: {size: 20, lineHeight: 2}},
        {content: 'a,b', font: {size: 20, lineHeight: 1}, textStrokeWidth: 4}
      ]);
      expect(multiple.height).toBe(40);
      expect(single.height).toBe(20);
      expect(high.height).toBe(40);
      expect(stroke.height).toBe(24);
    });
  });
});
