describe('Initial animation', function() {

  it('should grow an ellipse in place from its final center', function(done) {
    const chartConfig = {
      type: 'scatter',
      options: {
        animation: {
          duration: 1000
        },
        layout: {
          padding: 40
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
          legend: false,
          annotation: {
            annotations: [{
              type: 'ellipse',
              xMin: 1,
              xMax: 3,
              yMin: 1,
              yMax: 3,
              init: true,
              borderWidth: 0
            }]
          }
        }
      }
    };

    let checked = false;
    let finished = false;
    const finish = () => {
      if (!finished) {
        finished = true;
        done();
      }
    };

    chartConfig.plugins = [{
      id: 'ellipseInitAnimation',
      afterDraw(chart) {
        if (checked) {
          return;
        }
        const element = window.getAnnotationElements(chart)[0];
        const final = element.getProps(['centerX', 'centerY', 'width', 'height'], true);
        checked = true;
        expect(final.centerX).toBeCloseTo(75.2, 5);
        expect(final.centerY).toBeCloseTo(180.8, 5);
        expect(Math.abs(element.centerX - final.centerX)).toBeLessThan(1);
        expect(Math.abs(element.centerY - final.centerY)).toBeLessThan(5);
        expect(element.width).toBeLessThan(final.width);
        expect(element.height).toBeLessThan(final.height);
      },
      afterRender() {
        if (checked) {
          finish();
        }
      }
    }];

    window.acquireChart(chartConfig, {canvas: {width: 256, height: 256}});
  });

  const types = {
    box: 'x',
    ellipse: 'width',
    label: 'x',
    line: 'x2',
    point: 'radius',
    polygon: 'y'
  };

  for (const type of Object.keys(types)) {

    it(`should reach the final position once in ${type} annotation`, function(done) {

      const chartConfig = {
        type: 'scatter',
        options: {
          animation: {
            duration: 500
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
            legend: false,
            annotation: {
              common: {
              }
            }
          }
        }
      };

      const options = {
        type,
        xMin: 4,
        yMin: 4,
        xMax: 6,
        yMax: 6,
        radius: 40,
        borderWidth: 0
      };

      const pluginOpts = chartConfig.options.plugins.annotation;
      const commonOpts = pluginOpts.common;
      const property = types[type];
      let cycles = 0;

      chartConfig.plugins = [{
        id: 'initAnimEnabled',
        afterInit(chart) {
          chart.annotationCount = 0;
        },
        afterDraw(chart) {
          let element = window.getAnnotationElements(chart)[0];
          chart.init = element.options.init;
          if (type === 'polygon') {
            element = element.elements[0];
          }
          const opts = element.getProps([property], true);
          const valueFinal = opts[property];
          const value = element[property];
          if (value === valueFinal) {
            chart.annotationCount++;
          }
        },
        afterRender(chart) {
          cycles++;
          if (cycles === 2) {
            expect(chart.annotationCount <= 1 && chart.init).withContext(`with count ${chart.annotationCount}, init ${chart.init}`).toEqual(true);
            done();
          }
        }
      }];

      [commonOpts, options].forEach(function(targetOptions) {
        delete commonOpts.init;
        delete options.init;
        targetOptions.init = true;
        pluginOpts.annotations = [options];
        window.acquireChart(chartConfig);
      });

    });

    it(`should not update the position in ${type} annotation`, function(done) {

      const chartConfig = {
        type: 'scatter',
        options: {
          animation: {
            duration: 500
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
            legend: false,
            annotation: {
              common: {
              }
            }
          }
        }
      };

      const options = {
        type,
        xMin: 4,
        yMin: 4,
        xMax: 6,
        yMax: 6,
        radius: 40,
        borderWidth: 0
      };

      const pluginOpts = chartConfig.options.plugins.annotation;
      const commonOpts = pluginOpts.common;
      const property = types[type];
      let cycles = 0;

      chartConfig.plugins = [{
        id: 'initAnimDisabled',
        afterInit(chart) {
          chart.annotationCount = 0;
        },
        afterDraw(chart) {
          let element = window.getAnnotationElements(chart)[0];
          chart.init = element.options.init;
          if (type === 'polygon') {
            element = element.elements[0];
          }
          const opts = element.getProps([property], true);
          const valueFinal = opts[property];
          const value = element[property];
          if (value !== valueFinal) {
            chart.annotationCount++;
          }
        },
        afterRender(chart) {
          expect(chart.annotationCount === 0 && !chart.init).withContext(`with count ${chart.annotationCount}, init ${chart.init}`).toEqual(true);
          cycles++;
          if (cycles === 2) {
            done();
          }
        }
      }];

      [commonOpts, options].forEach(function(targetOptions) {
        delete commonOpts.init;
        delete options.init;
        targetOptions.init = false;
        pluginOpts.annotations = [options];
        window.acquireChart(chartConfig);
      });

    });

    it(` callback should not receive the element properties in ${type} annotation`, function(done) {

      const chartConfig = {
        type: 'scatter',
        options: {
          animation: {
            duration: 500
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
            legend: false,
            annotation: {
              common: {
              }
            }
          }
        }
      };

      const options = {
        type,
        xMin: 4,
        yMin: 4,
        xMax: 6,
        yMax: 6,
        radius: 40,
        borderWidth: 0
      };

      const pluginOpts = chartConfig.options.plugins.annotation;
      const commonOpts = pluginOpts.common;
      let cycles = 0;

      [commonOpts, options].forEach(function(targetOptions) {
        delete commonOpts.init;
        delete options.init;
        targetOptions.init = function({properties}) {
          expect(typeof properties === 'object').toEqual(true);
          cycles++;
          if (cycles === 2) {
            done();
          }
        };
        pluginOpts.annotations = [options];
        window.acquireChart(chartConfig);
      });

    });

  }

});
