import {createCanvas} from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {Chart, BarController, BarElement, CategoryScale, LinearScale} from 'chart.js';
import Annotation from 'chartjs-plugin-annotation';

function checkMixedModules(Host, plugin) {
  Host.register(plugin);
  const color = Host.defaults.color;
  Host.defaults.color = 'blue';
  const create = () => new Host(createCanvas(300, 320), {
    type: 'bar',
    data: {labels: ['a', 'b', 'c'], datasets: [{data: [1, 2, 3]}]},
    options: {
      animation: false,
      plugins: {
        annotation: {
          annotations: {
            box: {type: 'box', xMin: 0, xMax: 2, yMin: 1, yMax: 2, backgroundColor: 'red', borderWidth: 6}
          }
        }
      }
    }
  });
  const first = create();
  const second = create();
  first.destroy();
  second.update();
  const [box] = plugin.getAnnotations(second);
  assert.equal(box.options.drawTime, 'afterDatasetsDraw');
  assert.equal(box.options.borderColor, 'blue');
  assert.deepEqual(Array.from(second.ctx.getImageData(box.centerX, box.centerY, 1, 1).data), [255, 0, 0, 255]);
  Host.unregister(plugin);
  second.update();
  assert.equal(plugin.getAnnotations(second).length, 0);
  Host.defaults.color = function(ctx, options) {
    if (ctx.type === 'annotation') {
      assert.equal(this, undefined);
      assert.equal(ctx.chart, second);
      return options.borderWidth === 6 ? 'green' : color;
    }
    return color;
  };
  Host.register(plugin);
  second.update();
  assert.equal(plugin.getAnnotations(second).length, 1);
  assert.equal(plugin.getAnnotations(second)[0].options.borderColor, 'green');
  second.destroy();
  Host.unregister(plugin);
  assert.equal(Host.defaults.elements.boxAnnotation, undefined);
  Host.defaults.color = color;
}

const require = createRequire(process.argv[1]);
const cjs = require('chart.js');
cjs.Chart.register(cjs.BarController, cjs.BarElement, cjs.CategoryScale, cjs.LinearScale);
Chart.register(BarController, BarElement, CategoryScale, LinearScale);
checkMixedModules(cjs.Chart, Annotation);
checkMixedModules(Chart, require('chartjs-plugin-annotation'));
assert.ok(cjs.Chart.defaults.elements.boxAnnotation);
Chart.register(Annotation);

const canvas = createCanvas(300, 320);
const ctx = canvas.getContext('2d');

// Chart.js assumes ctx contains the canvas
ctx.canvas = canvas;

export const chart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: [],
    datasets: [{
      data: []
    }]
  },
  options: {
    plugins: {
      annotation: {
        clip: false,
        annotations: []
      }
    }
  },
  plugins: [Annotation]
});

