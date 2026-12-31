<script setup lang="ts">
import {Chart, type ChartConfiguration} from 'chart.js';
import {markRaw, onMounted, ref, shallowRef, useTemplateRef, watch} from 'vue';
import ChartActions from './ChartActions.vue';
import ChartView from './ChartView.vue';
import CodeEditor from './CodeEditor.vue';
import {imports} from './chart-imports';
import type {ChartAction} from './types';

const props = defineProps<{ code: string }>();

const actions = shallowRef<ChartAction[] | null>(null);
const config = shallowRef<ChartConfiguration | null>(null);
const error = ref<Error | null>(null);
const messages = ref<string[]>([]);
const output = ref<boolean | string>(false);
const view = useTemplateRef('view');

function evaluate(code: string) {
  error.value = null;

  if (!code) {
    config.value = null;
    return;
  }

  const context = {
    ...imports,
    console: {
      ...console,
      log(...args: unknown[]) {
        messages.value = [...messages.value, args.join(' ')].slice(-50);
      },
    },
    Chart,
  };

  const lines = Object.keys(context).map(
    (key) => `const ${key} = arguments[0].${key}`
  );

  const script = `
    'use strict';
    const module = {exports: {}};
    ${lines.join(';\n')};
    (function(){ ${code} })();
    return module.exports;
  `;

  try {
    const exports = new Function(script)(context);
    output.value = exports.output || false;

    if (!actions.value) {
      actions.value = exports.actions || null;
    }

    config.value = exports.config ? markRaw(exports.config) : null;
  } catch (e) {
    error.value = e as Error;
  }
}

watch(() => props.code, evaluate);
onMounted(() => evaluate(props.code));
</script>

<template>
  <div class="chart-editor">
    <ChartView
      ref="view"
      :config="config"
    />
    <ChartActions
      :actions="actions"
      @action="(action) => action.handler(view?.chart())"
    />
    <CodeEditor
      v-model:error="error"
      :messages="messages"
      :output="output"
      :value="code"
      @input="evaluate"
    />
  </div>
</template>
