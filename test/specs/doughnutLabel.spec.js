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
    const createLabel = function(circumference, options, canvas, rotation = -90) {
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
    });
  });
});
