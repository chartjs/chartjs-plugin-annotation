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
              content: 'start',
              xValue: 2,
              yValue: 8,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: 'start',
              rotation: 45,
              rotationOrigin: 'start'
            },
            startPoint: {
              type: 'point',
              xValue: 2,
              yValue: 8,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            center: {
              type: 'label',
              content: 'center',
              xValue: 5,
              yValue: 8,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 45
            },
            centerPoint: {
              type: 'point',
              xValue: 5,
              yValue: 8,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            end: {
              type: 'label',
              content: 'end',
              xValue: 8,
              yValue: 8,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: 'end',
              rotation: 45,
              rotationOrigin: 'end'
            },
            endPoint: {
              type: 'point',
              xValue: 8,
              yValue: 8,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            left: {
              type: 'label',
              content: 'left',
              xValue: 2,
              yValue: 5,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: {
                x: 'start'
              },
              rotation: 45,
              rotationOrigin: {
                x: 'start'
              }
            },
            leftPoint: {
              type: 'point',
              xValue: 2,
              yValue: 5,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            percentage: {
              type: 'label',
              content: 'percentage',
              xValue: 5,
              yValue: 5,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: '25%',
              rotation: 90,
              rotationOrigin: '25%'
            },
            percentagePoint: {
              type: 'point',
              xValue: 5,
              yValue: 5,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            right: {
              type: 'label',
              content: 'right',
              xValue: 8,
              yValue: 5,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: {
                x: 'end'
              },
              rotation: 45,
              rotationOrigin: {
                x: 'end'
              }
            },
            rightPoint: {
              type: 'point',
              xValue: 8,
              yValue: 5,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            top: {
              type: 'label',
              content: 'top',
              xValue: 2,
              yValue: 2,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: {
                y: 'start'
              },
              rotation: 90,
              rotationOrigin: {
                y: 'start'
              }
            },
            topPoint: {
              type: 'point',
              xValue: 2,
              yValue: 2,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            positionCenter: {
              type: 'label',
              content: 'positionCenter',
              xValue: 5,
              yValue: 2,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              rotation: 90,
              rotationOrigin: 'start'
            },
            positionCenterPoint: {
              type: 'point',
              xValue: 5,
              yValue: 2,
              radius: 3,
              backgroundColor: 'red',
              borderWidth: 0
            },
            bottom: {
              type: 'label',
              content: 'bottom',
              xValue: 8,
              yValue: 2,
              backgroundColor: 'rgba(33, 101, 171, 0.5)',
              position: {
                y: 'end'
              },
              rotation: 270,
              rotationOrigin: {
                y: 'end'
              }
            },
            bottomPoint: {
              type: 'point',
              xValue: 8,
              yValue: 2,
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
