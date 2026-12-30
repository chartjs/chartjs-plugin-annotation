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
            ellipse1: {
              type: 'ellipse',
              clip: false,
              xMin: 8,
              xMax: 10,
              yMin: 7.5,
              yMax: 9.5,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 20
            },
            ellipse2: {
              type: 'ellipse',
              xMin: 8,
              xMax: 10,
              yMin: 4,
              yMax: 6,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 20
            },
            ellipse3: {
              type: 'ellipse',
              clip: true,
              xMin: 8,
              xMax: 10,
              yMin: 0.5,
              yMax: 2.5,
              backgroundColor: 'red',
              borderColor: 'blue',
              borderWidth: 20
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
