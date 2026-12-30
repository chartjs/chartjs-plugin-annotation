# Label spacing

Select **Change scale range** to switch between 0–100 and 45–55. The lines stay at 49 and 51. When they are less than 32 pixels apart, each label moves by half the missing distance.

The plugin resolves `yAdjust` before positioning the label. During a zoom or resize, `context.element.label` can still describe the previous layout. On the first update it may be undefined. Use `getPixelForValue` on the current scale to find each line's position in pixels.

This example assumes two distinct horizontal lines with room above and below their labels. Near a chart edge, the plugin shifts the label before applying `yAdjust`, so the final gap can be smaller.

```js chart-editor
// <block:annotation:1>
const minDistance = 32; // Use a distance greater than the label height.

function threshold(value, otherValue, color) {
  return {
    type: 'line',
    scaleID: 'y',
    value,
    borderColor: color,
    label: {
      display: true,
      content: String(value),
      backgroundColor: color,
      padding: 4,
      yAdjust({chart}) {
        const y = chart.scales.y;
        const distance = y.getPixelForValue(value) - y.getPixelForValue(otherValue);
        const extra = Math.max(0, minDistance - Math.abs(distance));
        return Math.sign(distance) * extra / 2;
      }
    }
  };
}
// </block:annotation>

// <block:config:0>
const config = {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: 'Measurement',
      data: [46, 52, 47, 53, 48, 54]
    }]
  },
  options: {
    scales: {
      y: {min: 0, max: 100}
    },
    plugins: {
      annotation: {
        annotations: {
          lower: threshold(49, 51, 'rgb(35, 91, 158)'),
          upper: threshold(51, 49, 'rgb(154, 61, 16)')
        }
      }
    }
  }
};
// </block:config>

const actions = [{
  name: 'Change scale range',
  handler(chart) {
    const y = chart.options.scales.y;
    const zoomIn = y.min === 0;
    y.min = zoomIn ? 45 : 0;
    y.max = zoomIn ? 55 : 100;
    chart.update();
  }
}];

module.exports = {config, actions};
```
