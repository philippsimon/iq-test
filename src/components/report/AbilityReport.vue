<script setup lang="ts">
/** Ability report on the results page (ADR-0012): child details, profile, bands, exports. */
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getBattery, subtestsOf } from '../../batteries/registry'
import { useChild } from '../../composables/useChild'
import { useResults } from '../../composables/useResults'
import { bandText, buildReport, supportsEstimate } from '../../report/model'
import UiButton from '../UiButton.vue'
import ProfileChart from './ProfileChart.vue'

const props = defineProps<{ batteryId: string }>()
const { t, locale } = useI18n()
const { results } = useResults()
const { child, save } = useChild(props.batteryId)
const busy = ref(false)

watch(child, save, { deep: true })

const battery = computed(() => getBattery(props.batteryId)!)
const model = computed(() => buildReport(battery.value, subtestsOf(props.batteryId), results.value, child))
const withEstimate = supportsEstimate(props.batteryId)
const today = () => new Date().toLocaleDateString(locale.value, { year: 'numeric', month: 'long', day: 'numeric' })
const fileBase = () =>
  [t('report.export.fileName'), child.nickname.trim().replace(/[^\p{L}\p{N}]+/gu, '-'), new Date().toISOString().slice(0, 10)]
    .filter(Boolean)
    .join('-')
const translate = (key: string, params?: Record<string, unknown>) => t(key, params ?? {})

async function saveImage() {
  busy.value = true
  try {
    const { renderShareCard, downloadCanvas } = await import('../../report/canvas')
    await downloadCanvas(renderShareCard(model.value, translate, today()), `${fileBase()}.png`)
  } finally {
    busy.value = false
  }
}

async function savePdf() {
  busy.value = true
  try {
    const [{ buildPdf }, { downloadBlob }] = await Promise.all([import('../../report/pdf'), import('../../report/canvas')])
    downloadBlob(buildPdf(model.value, translate, today()).output('blob'), `${fileBase()}.pdf`)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="space-y-6 rounded-xl border border-slate-200 bg-white p-6" data-testid="ability-report">
    <div>
      <h2 class="text-2xl font-bold">{{ $t('report.heading') }}</h2>
      <p class="mt-1 max-w-3xl text-sm text-slate-600">{{ $t('report.intro') }}</p>
    </div>

    <fieldset class="flex flex-wrap items-end gap-4">
      <legend class="mb-2 font-semibold">{{ model.adult ? $t('report.child.headingAdult') : $t('report.child.heading') }}</legend>
      <label class="flex flex-col text-sm">
        {{ $t('report.child.nickname') }}
        <input
          v-model="child.nickname"
          data-testid="child-nickname"
          maxlength="40"
          class="mt-1 rounded-md border border-slate-300 px-2 py-1"
        />
      </label>
      <label class="flex flex-col text-sm">
        {{ $t('report.child.years') }}
        <input
          v-model.number="child.years"
          data-testid="child-years"
          type="number"
          min="3"
          max="99"
          class="mt-1 w-24 rounded-md border border-slate-300 px-2 py-1"
        />
      </label>
      <label class="flex flex-col text-sm">
        {{ $t('report.child.months') }}
        <input
          v-model.number="child.months"
          data-testid="child-months"
          type="number"
          min="0"
          max="11"
          class="mt-1 w-20 rounded-md border border-slate-300 px-2 py-1"
        />
      </label>
      <p class="text-xs text-slate-500">{{ $t('report.child.localOnly') }}</p>
    </fieldset>

    <div v-if="withEstimate" class="space-y-3">
      <h3 class="text-lg font-semibold">{{ $t('report.estimate.heading') }}</h3>
      <p v-if="!model.hasAge" class="text-sm text-slate-600" data-testid="need-age">{{ $t('report.child.needAge') }}</p>
      <p v-else-if="model.ageOutOfRange" class="text-sm text-slate-600" data-testid="age-out-of-range">
        {{ $t('report.child.outsideAges', { from: model.normAges![0], to: model.normAges![1] }) }}
      </p>
      <div v-else class="grid gap-4 md:grid-cols-2">
        <div
          v-for="[kind, band] in [['full', model.full], ['nonverbal', model.nonverbal]] as const"
          :key="kind"
          class="rounded-lg bg-brand-50 p-4"
          :data-testid="`band-${kind}`"
        >
          <p class="text-sm font-medium text-slate-700">{{ $t(`report.estimate.${kind}`) }}</p>
          <template v-if="band">
            <p class="text-3xl font-bold text-brand-700">{{ bandText(band, translate) }}</p>
            <p class="text-sm text-slate-700">{{ $t(`report.estimate.classes.${band.classification}`) }}</p>
          </template>
          <p v-else class="text-sm text-slate-600">
            {{ kind === 'full' ? $t('report.estimate.needMoreFull') : $t('report.estimate.needMoreNonverbal') }}
          </p>
          <p v-if="kind === 'nonverbal'" class="mt-2 text-xs text-slate-500">{{ $t('report.estimate.nonverbalHint') }}</p>
        </div>
      </div>
      <p v-if="model.full || model.nonverbal" class="text-xs text-amber-800" data-testid="estimate-caveat">
        {{ $t('report.estimate.caveat') }}
      </p>
    </div>

    <div class="space-y-3">
      <h3 class="text-lg font-semibold">{{ $t('report.profile.heading') }}</h3>
      <template v-if="model.chart">
        <p class="text-sm text-slate-600">{{ $t('report.profile.explain') }}</p>
        <ProfileChart :chart="model.chart" :scale="model.scale" />
        <p v-if="model.scale === 'age'" class="text-xs text-slate-500">{{ $t('report.profile.legendAge') }}</p>
        <ul class="grid gap-3 md:grid-cols-2" data-testid="profile-list">
          <li
            v-for="row in model.chart.rows"
            :key="row.indexArea"
            :data-testid="`profile-${row.indexArea}`"
            :data-level="row.level"
            class="rounded-lg border border-slate-200 p-3 text-sm"
          >
            <p class="font-medium">
              {{ $t(`indexAreas.${row.indexArea}`) }}:
              <span :class="row.level === 'strength' ? 'text-brand-700' : row.level === 'weakness' ? 'text-slate-600' : ''">
                {{ row.level === 'strength' ? '▲ ' : row.level === 'weakness' ? '▼ ' : '' }}{{ $t(`report.profile.levels.${row.level}`) }}
              </span>
            </p>
            <p class="text-slate-600">{{ $t(`report.areas.${row.indexArea}.what`) }}</p>
            <p v-if="row.level !== 'typical'" class="mt-1 text-slate-800">{{ $t(`report.areas.${row.indexArea}.${row.level}`) }}</p>
          </li>
        </ul>
      </template>
      <p v-else class="text-sm text-slate-600" data-testid="profile-need-more">{{ $t('report.profile.needMore') }}</p>
    </div>

    <div class="space-y-2">
      <h3 class="text-lg font-semibold">{{ $t('report.export.heading') }}</h3>
      <div class="flex flex-wrap gap-3">
        <UiButton data-testid="export-image" :disabled="busy" @click="saveImage">{{ $t('report.export.image') }}</UiButton>
        <UiButton data-testid="export-pdf" variant="secondary" :disabled="busy" @click="savePdf">{{ $t('report.export.pdf') }}</UiButton>
        <span v-if="busy" role="status" class="self-center text-sm text-slate-500">{{ $t('report.export.generating') }}</span>
      </div>
    </div>
  </section>
</template>
