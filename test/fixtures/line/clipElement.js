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
            line1: {
              type: 'line',
              clip: false,
              xMin: 6,
              xMax: 10,
              yMin: 8.5,
              yMax: 8.5,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 30
            },
            line2: {
              type: 'line',
              xMin: 6,
              xMax: 10,
              yMin: 5,
              yMax: 5,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 30
            },
            line3: {
              type: 'line',
              clip: true,
              xMin: 6,
              xMax: 10,
              yMin: 1.5,
              yMax: 1.5,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 30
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
