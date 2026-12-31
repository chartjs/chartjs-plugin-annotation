module.exports = {
  config: {
    type: 'doughnut',
    data: {
      labels: ['Data1', 'Data2'],
      datasets: [{
        data: [102, 200],
        backgroundColor: ['lightgray', 'gray']
      }]
    },
    options: {
      layout: {
        padding: 60
      },
      plugins: {
        legend: false,
        annotation: {
          annotations: {
            doughnutLabel: {
              type: 'doughnutLabel',
              clip: false,
              autoFit: false,
              backgroundColor: 'red',
              content: 'label',
              yAdjust: 70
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
