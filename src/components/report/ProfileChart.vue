<script setup lang="ts">
import { computed } from 'vue'
import type { ReportModel } from '../../report/model'

const props = defineProps<{ chart: NonNullable<ReportModel['chart']>; scale: ReportModel['scale'] }>()

const W = 640
const LABEL_W = 210
const ROW_H = 44
const PLOT_W = W - LABEL_W - 20
const height = computed(() => props.chart.rows.length * ROW_H + 40)
const x = (v: number) => LABEL_W + ((v - props.chart.min) / (props.chart.max - props.chart.min)) * PLOT_W
</script>

<template>
  <svg
    :viewBox="`0 0 ${W} ${height}`"
    class="w-full max-w-3xl"
    role="img"
    :aria-label="$t('report.profile.chartLabel')"
    data-testid="profile-chart"
  >
    <rect
      v-if="chart.typical"
      :x="x(chart.typical[0])"
      y="0"
      :width="x(chart.typical[1]) - x(chart.typical[0])"
      :height="chart.rows.length * ROW_H"
      fill="#eef2ff"
    />
    <line
      v-if="scale === 'age'"
      :x1="x(100)"
      :x2="x(100)"
      y1="0"
      :y2="chart.rows.length * ROW_H"
      stroke="#6366f1"
      stroke-dasharray="4 4"
    />
    <g v-for="(row, i) in chart.rows" :key="row.indexArea" :transform="`translate(0 ${i * ROW_H})`">
      <text x="0" :y="ROW_H / 2 + 5" font-size="15" fill="#0f172a">{{ $t(`indexAreas.${row.indexArea}`) }}</text>
      <line :x1="LABEL_W" :x2="LABEL_W + PLOT_W" :y1="ROW_H / 2" :y2="ROW_H / 2" stroke="#cbd5e1" />
      <rect
        :x="LABEL_W"
        :y="ROW_H / 2 - 8"
        :width="x(row.value) - LABEL_W"
        height="16"
        rx="4"
        :fill="row.level === 'strength' ? '#4338ca' : row.level === 'weakness' ? '#94a3b8' : '#818cf8'"
      />
      <text
        :x="x(row.value) + 6"
        :y="ROW_H / 2 + 5"
        font-size="13"
        :fill="'#334155'"
        :font-weight="row.level === 'typical' ? 400 : 700"
      >
        {{ row.level === 'strength' ? '▲' : row.level === 'weakness' ? '▼' : '' }}
      </text>
    </g>
    <g :transform="`translate(0 ${chart.rows.length * ROW_H + 24})`" font-size="12" fill="#475569">
      <template v-if="scale === 'age'">
        <text :x="LABEL_W" text-anchor="start">{{ $t('report.profile.scaleLow') }}</text>
        <text :x="x(100)" text-anchor="middle">{{ $t('report.profile.scaleMid') }}</text>
        <text :x="LABEL_W + PLOT_W" text-anchor="end">{{ $t('report.profile.scaleHigh') }}</text>
      </template>
      <template v-else>
        <text :x="LABEL_W" text-anchor="start">0 %</text>
        <text :x="LABEL_W + PLOT_W" text-anchor="end">100 %</text>
      </template>
    </g>
  </svg>
</template>
