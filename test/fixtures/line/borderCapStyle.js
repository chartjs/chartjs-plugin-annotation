module.exports = {
  config: {
    type: 'scatter',
    options: {
      scales: {
        x: {
          display: false,
          min: 0,
          max: 100
        },
        y: {
          display: false,
          min: 0,
          max: 100
        }
      },
      plugins: {
        annotation: {
          annotations: {
            butt: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 90,
              yMax: 90,
              borderCapStyle: 'butt',
              borderColor: 'red',
              borderWidth: 20
            },
            buttDash: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 90,
              yMax: 90,
              borderCapStyle: 'butt',
              borderColor: 'red',
              borderWidth: 20,
              borderDash: [30, 40]
            },
            buttCurve: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 40,
              yMax: 40,
              borderCapStyle: 'butt',
              borderColor: 'red',
              borderWidth: 20,
              curve: true
            },
            buttArrow: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 40,
              yMax: 40,
              borderCapStyle: 'butt',
              borderColor: 'red',
              borderWidth: 10,
              arrowHeads: {
                end: {
                  display: true,
                  length: 30,
                  width: 15
                }
              }
            },
            round: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 75,
              yMax: 75,
              borderCapStyle: 'round',
              borderColor: 'red',
              borderWidth: 20
            },
            roundDash: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 75,
              yMax: 75,
              borderCapStyle: 'round',
              borderColor: 'red',
              borderWidth: 20,
              borderDash: [30, 40]
            },
            roundCurve: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 25,
              yMax: 25,
              borderCapStyle: 'round',
              borderColor: 'red',
              borderWidth: 20,
              curve: true
            },
            roundArrow: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 25,
              yMax: 25,
              borderCapStyle: 'round',
              borderColor: 'red',
              borderWidth: 10,
              arrowHeads: {
                end: {
                  display: true,
                  length: 30,
                  width: 15
                }
              }
            },
            square: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 60,
              yMax: 60,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 20
            },
            squareDash: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 60,
              yMax: 60,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 20,
              borderDash: [30, 40]
            },
            squareCurve: {
              type: 'line',
              xMin: 10,
              xMax: 45,
              yMin: 10,
              yMax: 10,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 20,
              curve: true
            },
            squareArrow: {
              type: 'line',
              xMin: 55,
              xMax: 90,
              yMin: 10,
              yMax: 10,
              borderCapStyle: 'square',
              borderColor: 'red',
              borderWidth: 10,
              arrowHeads: {
                end: {
                  display: true,
                  length: 30,
                  width: 15
                }
              }
            }
          }
        }
      }
    }
  }
};
