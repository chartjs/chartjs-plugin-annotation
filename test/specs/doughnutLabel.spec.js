describe('Doughnut label annotation', function() {
  describe('auto', jasmine.fixtures('doughnutLabel'));

  const rotated = window.helpers.rotated;

  describe('inRange', function() {
    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const annotation = {
        type: 'doughnutLabel',
        content: ['This is', 'my text'],
        position: 'center',
        rotation
      };

      const chart = window.acquireChart({
        type: 'doughnut',
        data: {
          labels: ['Data1', 'Data2', 'Data3', 'Data4'],
          datasets: [{
            data: [102, 200, 80, 55],
          }],
        },
        options: {
          animation: false,
          plugins: {
            legend: false,
            annotation: {
              annotations: {
                test: annotation
              }
            }
          }
        }
      });
      const element = window.getAnnotationElements(chart)[0];
      const center = element.getCenterPoint();

      it('should return true inside element', function() {
        for (const x of [element.x, element.x + element.width / 2, element.x2]) {
          for (const y of [element.y, element.y + element.height / 2, element.y2]) {
            const point = rotated({x, y}, center, rotation / 180 * Math.PI);
            expect(element.inRange(point.x, point.y)).toEqual(true);
          }
        }
      });

      it('should return false outside element', function() {
        for (const x of [element.x - 1, element.x2 + 1]) {
          for (const y of [element.y, element.y + element.height / 2, element.y2]) {
            const point = rotated({x, y}, center, rotation / 180 * Math.PI);
            expect(element.inRange(point.x, point.y)).toEqual(false);
          }
        }
        for (const x of [element.x, element.x + element.width / 2, element.x2]) {
          for (const y of [element.y - 1, element.y2 + 1]) {
            const point = rotated({x, y}, center, rotation / 180 * Math.PI);
            expect(element.inRange(point.x, point.y)).toEqual(false);
          }
        }
      });
    }
  });

  describe('spacing', function() {
    const createLabel = function(circumference, options, canvas, rotation = -90, cutout = '50%') {
      const chart = window.acquireChart({
        type: 'doughnut',
        data: {
          datasets: [{
            data: [1, 1],
            borderWidth: 0,
          }],
        },
        options: {
          animation: false,
          circumference,
          rotation,
          cutout,
          plugins: {
            legend: false,
            annotation: {
              annotations: {
                test: {
                  type: 'doughnutLabel',
                  content: ['This is', 'my text'],
                  font: {size: 200},
                  ...options
                }
              }
            }
          }
        }
      }, {canvas});
      const element = window.getAnnotationElements(chart)[0];
      const {innerRadius} = chart.getDatasetMeta(0).controller;
      return {chart, element, innerRadius, labelRadius: Math.hypot(element.width, element.height) / 2};
    };

    it('should reduce the label on a full doughnut', function() {
      for (const spacing of [0, 1, 20]) {
        const {element, innerRadius, labelRadius} = createLabel(360, {spacing});
        expect(labelRadius).toBeCloseTo(innerRadius - spacing);
        expect(element._radius).toBeCloseTo(innerRadius - spacing);
      }
    });

    for (const circumference of [90, 180]) {
      it(`should reduce the label when the chart area cuts the inner circle, with circumference ${circumference}`, function() {
        const canvas = {width: 512, height: 256};
        const {innerRadius, labelRadius: maxRadius} = createLabel(circumference, {spacing: 0}, canvas);
        expect(maxRadius).toBeLessThan(innerRadius);
        for (const spacing of [1, 20]) {
          expect(createLabel(circumference, {spacing}, canvas).labelRadius).toBeCloseTo(maxRadius - spacing);
        }
        expect(createLabel(circumference, {spacing: 10, borderWidth: 6}, canvas).labelRadius).toBeCloseTo(maxRadius - 13);
      });
    }

    it('should fit the label in the largest circle of a quarter doughnut', function() {
      const {innerRadius, labelRadius} = createLabel(90, {spacing: 0});
      expect(labelRadius).toBeCloseTo(innerRadius * (Math.SQRT2 - 1));
    });

    for (const [circumference, rotation] of [[90, -90], [90, 0], [90, 90], [90, 180], [90, -45], [120, -90], [145, -45], [180, -90], [180, 0], [270, -90], [360, 0]]) {
      it(`should keep the label in the visible inner circle, with circumference ${circumference} and rotation ${rotation}`, function() {
        for (const canvas of [{width: 512, height: 512}, {width: 512, height: 256}]) {
          for (const spacing of [0, 10]) {
            const {chart, element, innerRadius} = createLabel(circumference, {spacing}, canvas, rotation);
            const {left, top, right, bottom} = chart.chartArea;
            const {x, y, x2, y2, _centerX, _centerY} = element;
            expect(element.width).toBeGreaterThan(0);
            expect(x).toBeGreaterThanOrEqual(left + spacing);
            expect(y).toBeGreaterThanOrEqual(top + spacing);
            expect(x2).toBeLessThanOrEqual(right - spacing);
            expect(y2).toBeLessThanOrEqual(bottom - spacing);
            for (const cornerX of [x, x2]) {
              for (const cornerY of [y, y2]) {
                expect(Math.hypot(cornerX - _centerX, cornerY - _centerY)).toBeLessThanOrEqual(innerRadius - spacing + 0.001);
              }
            }
          }
        }
      });
    }

    for (const [rotation, canvas] of [[-80, {width: 512, height: 512}], [-135, {width: 512, height: 256}], [-45, {width: 256, height: 512}]]) {
      it(`should keep the circle around the label in the visible inner circle, with rotation ${rotation}`, function() {
        const {chart, element, innerRadius, labelRadius} = createLabel(90, {spacing: 0}, canvas, rotation, '80%');
        const {left, top, right, bottom} = chart.chartArea;
        const {centerX, centerY, _centerX, _centerY} = element;
        expect(labelRadius).toBeGreaterThan(0);
        expect(centerX - labelRadius).toBeGreaterThanOrEqual(left - 0.001);
        expect(centerY - labelRadius).toBeGreaterThanOrEqual(top - 0.001);
        expect(centerX + labelRadius).toBeLessThanOrEqual(right + 0.001);
        expect(centerY + labelRadius).toBeLessThanOrEqual(bottom + 0.001);
        expect(Math.hypot(centerX - _centerX, centerY - _centerY) + labelRadius).toBeLessThanOrEqual(innerRadius + 0.001);
        if (rotation === -80) {
          expect(Math.hypot(centerX - _centerX, centerY - _centerY) + labelRadius).toBeCloseTo(innerRadius);
        }
      });
    }

    it('should not move the label when autoFit is false', function() {
      for (const spacing of [0, 20]) {
        const {element, innerRadius} = createLabel(90, {spacing, autoFit: false, font: {size: 12}});
        expect(element.centerX).toBeCloseTo(element._centerX - innerRadius / 2);
        expect(element.centerY).toBeCloseTo(element._centerY - innerRadius / 2);
      }
    });

    for (const rotation of [-90, 90]) {
      it(`should not draw the background when it is out of the visible inner circle, with rotation ${rotation}`, function() {
        const canvas = {width: 512, height: 256};
        const {innerRadius} = createLabel(180, {spacing: 0}, canvas, rotation);
        expect(createLabel(180, {spacing: innerRadius / 2 - 1}, canvas, rotation).element._radius).toBeCloseTo(innerRadius / 2 + 1);
        expect(createLabel(180, {spacing: innerRadius / 2}, canvas, rotation).element._radius).toBe(0);
        expect(createLabel(180, {spacing: innerRadius / 2 + 1}, canvas, rotation).element._radius).toBe(0);
      });
    }

    it('should reduce the label by half of the border width', function() {
      const {innerRadius, labelRadius} = createLabel(360, {spacing: 10, borderWidth: 6});
      expect(labelRadius).toBeCloseTo(innerRadius - 13);
    });

    it('should not throw when is greater than the inner radius', function() {
      for (const circumference of [360, 90]) {
        const {element, labelRadius} = createLabel(circumference, {spacing: 1000});
        expect(element._radius).toBe(0);
        expect(labelRadius).toBe(0);
      }
      const {innerRadius} = createLabel(360, {spacing: 0});
      expect(createLabel(360, {spacing: innerRadius + 1}).element._radius).toBe(0);
    });
  });
});
