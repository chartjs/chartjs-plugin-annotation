describe('Point annotation', function() {
  describe('auto', jasmine.fixtures('point'));

  it('should not stroke while its animated radius is 0', function() {
    const chart = window.scatterChart(10, 10, {
      point: {
        type: 'point',
        xValue: 5,
        yValue: 5,
        radius: 10,
        borderWidth: 1
      }
    });
    const [point] = window.getAnnotationElements(chart);
    const stroke = spyOn(chart.ctx, 'stroke');

    point.draw(chart.ctx);
    expect(stroke).toHaveBeenCalledTimes(1);

    stroke.calls.reset();
    point.radius = 0;
    point.draw(chart.ctx);
    expect(stroke).not.toHaveBeenCalled();
  });

  describe('inRange', function() {
    const annotation1 = {
      type: 'point',
      xValue: 7,
      yValue: 7,
      radius: 30
    };
    const annotation2 = {
      type: 'point',
      xValue: 3,
      yValue: 3,
      radius: 5
    };
    const annotation3 = {
      type: 'point',
      xValue: 5,
      yValue: 5,
      radius: 0
    };

    const chart = window.scatterChart(10, 10, {annotation1, annotation2, annotation3});
    const elems = window.getAnnotationElements(chart).filter(el => el.options.radius > 0);
    const elemsNoRad = window.getAnnotationElements(chart).filter(el => el.options.radius === 0);

    elems.forEach(function(element) {
      it(`should return true inside element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const radius = element.height / 2;
          for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
            const rad = angle * (Math.PI / 180);
            const {x, y} = {
              x: element.centerX + Math.cos(rad) * (radius + halfBorder - 1),
              y: element.centerY + Math.sin(rad) * (radius + halfBorder - 1)
            };
            expect(element.inRange(x, y)).withContext(`angle: ${angle}, radius: ${radius}, borderWidth: ${borderWidth}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(true);
          }
        }
      });

      it(`should return false outside element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const radius = element.height / 2;
          for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
            const rad = angle * (Math.PI / 180);
            const {x, y} = {
              x: element.centerX + Math.cos(rad) * (radius + halfBorder + 1),
              y: element.centerY + Math.sin(rad) * (radius + halfBorder + 1)
            };
            expect(element.inRange(x, y)).withContext(`angle: ${angle}, radius: ${radius}, borderWidth: ${borderWidth}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(false);
          }
        }
      });
    });

    elemsNoRad.forEach(function(element) {
      it(`should return false radius is 0 element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          for (const x of [element.centerX - halfBorder, element.centerX + halfBorder]) {
            expect(element.inRange(x, element.centerY)).toEqual(false);
          }
          for (const y of [element.centerY - halfBorder, element.centerY + halfBorder]) {
            expect(element.inRange(element.centerY, y)).toEqual(false);
          }
        }
      });
    });
  });

  describe('inRange with hit tolerance', function() {
    const annotation1 = {
      type: 'point',
      xValue: 7,
      yValue: 7,
      radius: 30,
      hitTolerance: 5
    };
    const annotation2 = {
      type: 'point',
      xValue: 3,
      yValue: 3,
      radius: 5,
      hitTolerance: 20
    };
    const annotation3 = {
      type: 'point',
      xValue: 5,
      yValue: 5,
      radius: 0,
      hitTolerance: 10
    };

    const chart = window.scatterChart(10, 10, {annotation1, annotation2, annotation3});
    const elems = window.getAnnotationElements(chart).filter(el => el.options.radius > 0);
    const elemsNoRad = window.getAnnotationElements(chart).filter(el => el.options.radius === 0);

    elems.forEach(function(element) {
      it(`should return true inside element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const halfTolerance = element.options.hitTolerance / 2;
          const radius = element.height / 2;
          for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
            const rad = angle * (Math.PI / 180);
            const {x, y} = {
              x: element.centerX + Math.cos(rad) * (radius + halfBorder + halfTolerance - 1),
              y: element.centerY + Math.sin(rad) * (radius + halfBorder + halfTolerance - 1)
            };
            expect(element.inRange(x, y)).withContext(`angle: ${angle}, radius: ${radius}, borderWidth: ${borderWidth}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(true);
          }
        }
      });

      it(`should return false outside element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const halfTolerance = element.options.hitTolerance / 2;
          const radius = element.height / 2;
          for (const angle of [0, 45, 90, 135, 180, 225, 270, 315]) {
            const rad = angle * (Math.PI / 180);
            const {x, y} = {
              x: element.centerX + Math.cos(rad) * (radius + halfBorder + halfTolerance + 1),
              y: element.centerY + Math.sin(rad) * (radius + halfBorder + halfTolerance + 1)
            };
            expect(element.inRange(x, y)).withContext(`angle: ${angle}, radius: ${radius}, borderWidth: ${borderWidth}, {x: ${x.toFixed(1)}, y: ${y.toFixed(1)}}`).toEqual(false);
          }
        }
      });
    });

    elemsNoRad.forEach(function(element) {
      it(`should return false radius is 0 element '${element.options.id}'`, function() {
        for (const borderWidth of [0, 10]) {
          const halfBorder = borderWidth / 2;
          element.options.borderWidth = borderWidth;
          const halfTolerance = element.options.hitTolerance / 2;
          for (const x of [element.centerX - halfBorder - halfTolerance, element.centerX + halfBorder + halfTolerance]) {
            expect(element.inRange(x, element.centerY)).toEqual(false);
          }
          for (const y of [element.centerY - halfBorder - halfTolerance, element.centerY + halfBorder + halfTolerance]) {
            expect(element.inRange(element.centerY, y)).toEqual(false);
          }
        }
      });
    });
  });

  describe('interaction', function() {
    const outer = {
      type: 'point',
      xValue: 5,
      yValue: 5,
      radius: 40,
      borderWidth: 0
    };
    const inner = {
      type: 'point',
      xValue: 5,
      yValue: 5,
      radius: 20,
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
            const points = [{x: outerEl.x, y: outerEl.centerY},
              {x: innerEl.x, y: innerEl.centerY},
              {x: innerEl.centerX, y: innerEl.centerY},
              {x: innerEl.x2 + 1, y: innerEl.centerY},
              {x: outerEl.x2 + 1, y: outerEl.centerY},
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
