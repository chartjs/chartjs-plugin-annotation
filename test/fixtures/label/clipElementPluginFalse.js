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
          clip: false,
          annotations: {
            label1: {
              type: 'label',
              clip: true,
              xValue: 10,
              yValue: 8.5,
              content: 'label',
              backgroundColor: 'red',
              padding: 20
            },
            label2: {
              type: 'label',
              xValue: 10,
              yValue: 5,
              content: 'label',
              backgroundColor: 'red',
              padding: 20
            },
            label3: {
              type: 'label',
              clip: false,
              xValue: 10,
              yValue: 1.5,
              content: 'label',
              backgroundColor: 'red',
              padding: 20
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
