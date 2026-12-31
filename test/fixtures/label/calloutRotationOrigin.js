module.exports = {
  tolerance: 0.0003,
  config: {
    type: 'scatter',
    options: {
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
            start: {
              type: 'label',
              content: ['callout', 'origin: start'],
              xValue: 2,
              yValue: 8,
              xAdjust: 120,
              yAdjust: 30,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 45,
              rotationOrigin: 'start',
              callout: {
                display: true,
                borderColor: 'black'
              }
            },
            startPoint: {
              type: 'point',
              xValue: 2,
              yValue: 8,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            end: {
              type: 'label',
              content: ['callout', 'origin: end'],
              xValue: 6,
              yValue: 8,
              xAdjust: 130,
              yAdjust: 40,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 45,
              rotationOrigin: 'end',
              callout: {
                display: true,
                borderColor: 'black'
              }
            },
            endPoint: {
              type: 'point',
              xValue: 6,
              yValue: 8,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            left: {
              type: 'label',
              content: ['callout', 'origin: left'],
              xValue: 2,
              yValue: 3,
              xAdjust: 100,
              yAdjust: -20,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 90,
              rotationOrigin: {
                x: 'start'
              },
              callout: {
                display: true,
                borderColor: 'black'
              }
            },
            leftPoint: {
              type: 'point',
              xValue: 2,
              yValue: 3,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            right: {
              type: 'label',
              content: ['callout', 'origin: right'],
              xValue: 6,
              yValue: 3,
              xAdjust: 100,
              yAdjust: 40,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 315,
              rotationOrigin: {
                x: 'end'
              },
              callout: {
                display: true,
                borderColor: 'black'
              }
            },
            rightPoint: {
              type: 'point',
              xValue: 6,
              yValue: 3,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            }
          }
        }
      }
    }
  },
  options: {
    spriteText: true
  }
};
