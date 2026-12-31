const content = document.createElement('canvas');
content.width = 30;
content.height = 10;
content.getContext('2d').fillRect(0, 0, 30, 10);

module.exports = {
  config: {
    type: 'scatter',
    options: {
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
        annotation: {
          annotations: {
            box1: {
              type: 'box',
              clip: false,
              xMin: 8,
              xMax: 10,
              yMin: 7.5,
              yMax: 9.5,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 10,
              label: {
                display: true,
                content: content,
                xAdjust: 20
              }
            },
            box2: {
              type: 'box',
              clip: false,
              xMin: 8,
              xMax: 10,
              yMin: 4,
              yMax: 6,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 10,
              label: {
                display: true,
                clip: () => undefined,
                content: content,
                xAdjust: 20
              }
            },
            box3: {
              type: 'box',
              xMin: 8,
              xMax: 10,
              yMin: 0.5,
              yMax: 2.5,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 10,
              label: {
                display: true,
                clip: false,
                content: content,
                xAdjust: 20
              }
            }
          }
        }
      }
    }
  },
  options: {
    canvas: {
      width: 256,
      height: 256
    }
  }
};
