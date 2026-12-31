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
            polygon1: {
              type: 'polygon',
              clip: false,
              xValue: 10,
              yValue: 8.5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2,
              point: {
                radius: 8,
                backgroundColor: 'black',
                borderColor: 'black'
              }
            },
            polygon2: {
              type: 'polygon',
              xValue: 10,
              yValue: 5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2,
              point: {
                radius: 8,
                backgroundColor: 'black',
                borderColor: 'black'
              }
            },
            polygon3: {
              type: 'polygon',
              clip: false,
              xValue: 10,
              yValue: 1.5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2,
              point: {
                clip: true,
                radius: 8,
                backgroundColor: 'black',
                borderColor: 'black'
              }
            }
          }
        }
      }
    }
  },
  options: {
    spriteText: true,
    canvas: {
      width: 256,
      height: 256
    }
  }
};
