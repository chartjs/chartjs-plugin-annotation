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
            point1: {
              type: 'point',
              clip: false,
              xValue: 10,
              yValue: 8.5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2
            },
            point2: {
              type: 'point',
              xValue: 10,
              yValue: 5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2
            },
            point3: {
              type: 'point',
              clip: true,
              xValue: 10,
              yValue: 1.5,
              radius: 25,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 2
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
