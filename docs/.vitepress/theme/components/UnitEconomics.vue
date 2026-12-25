<script setup lang="ts">
/**
 * <UnitEconomics /> — interactive SaaS unit-economics calculator.
 * Optional props set the starting values, e.g. <UnitEconomics :arpa="500" :cac="6000" />.
 */
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{ arpa?: number; margin?: number; churn?: number; cac?: number; title?: string }>(),
  { arpa: 400, margin: 80, churn: 2, cac: 5000, title: 'Unit economics calculator' },
)

const arpa = ref(props.arpa) // revenue per account per month
const margin = ref(props.margin) // gross margin %
const churn = ref(props.churn) // monthly logo churn %
const cac = ref(props.cac) // cost to acquire one customer

const monthlyGrossProfit = computed(() => arpa.value * (margin.value / 100))
const lifetimeMonths = computed(() => (churn.value > 0 ? 100 / churn.value : Infinity))
const ltv = computed(() => monthlyGrossProfit.value * lifetimeMonths.value)
const ratio = computed(() => (cac.value > 0 ? ltv.value / cac.value : Infinity))
const payback = computed(() => (monthlyGrossProfit.value > 0 ? cac.value / monthlyGrossProfit.value : Infinity))

const money = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }) : '∞'
const num = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : '∞')

const ratioState = computed(() => (ratio.value >= 3 ? 'good' : ratio.value >= 1.5 ? 'ok' : 'bad'))
const paybackState = computed(() => (payback.value <= 12 ? 'good' : payback.value <= 24 ? 'ok' : 'bad'))
const verdict = computed(() => {
  if (ratioState.value === 'good' && paybackState.value === 'good')
    return 'Healthy: every customer pays back fast and returns well over three times what it cost to win. You can afford to spend more on growth.'
  if (ratioState.value === 'bad' || paybackState.value === 'bad')
    return 'Unhealthy: you lose money on growth or wait years to recover it. Raise price, cut acquisition cost, or reduce churn before scaling.'
  return 'Workable but tight: growth is fundable, yet small changes in churn or CAC can flip it. Look for the cheapest lever to pull.'
})
</script>

<template>
  <section class="ue">
    <header><span class="badge">CALCULATOR</span><strong>{{ title }}</strong></header>
    <div class="inputs">
      <label>Revenue per customer / month (ARPA)
        <span class="row"><input type="range" min="10" max="5000" step="10" v-model.number="arpa" /><input type="number" min="0" v-model.number="arpa" /></span>
      </label>
      <label>Gross margin %
        <span class="row"><input type="range" min="10" max="95" step="1" v-model.number="margin" /><input type="number" min="0" max="100" v-model.number="margin" /></span>
      </label>
      <label>Monthly churn %
        <span class="row"><input type="range" min="0.2" max="10" step="0.1" v-model.number="churn" /><input type="number" min="0" step="0.1" v-model.number="churn" /></span>
      </label>
      <label>Customer acquisition cost (CAC)
        <span class="row"><input type="range" min="100" max="100000" step="100" v-model.number="cac" /><input type="number" min="0" v-model.number="cac" /></span>
      </label>
    </div>
    <div class="out">
      <div><span>Gross profit / month</span><strong>{{ money(monthlyGrossProfit) }}</strong></div>
      <div><span>Avg. lifetime</span><strong>{{ num(lifetimeMonths, 0) }} mo</strong></div>
      <div><span>LTV (gross profit)</span><strong>{{ money(ltv) }}</strong></div>
      <div :class="ratioState"><span>LTV : CAC</span><strong>{{ num(ratio) }} : 1</strong></div>
      <div :class="paybackState"><span>CAC payback</span><strong>{{ num(payback) }} mo</strong></div>
    </div>
    <p class="verdict">{{ verdict }}</p>
    <p class="fine">LTV = ARPA × gross margin ÷ monthly churn. Payback = CAC ÷ (ARPA × gross margin). Rules of thumb: LTV:CAC ≥ 3, payback ≤ 12 months (SMB) or ≤ 24 months (enterprise).</p>
  </section>
</template>

<style scoped>
.ue { margin: 24px 0; border: 1px solid var(--vp-c-divider); border-radius: 14px; padding: 14px 18px; background: var(--vp-c-bg-soft); }
header { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; }
.badge { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; background: #f59e0b; color: #fff; padding: 2px 8px; border-radius: 999px; }
.inputs { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px 20px; }
label { font-size: 13px; color: var(--vp-c-text-2); display: flex; flex-direction: column; gap: 4px; }
.row { display: flex; gap: 8px; align-items: center; }
.row input[type='range'] { flex: 1; accent-color: var(--vp-c-brand-1); }
.row input[type='number'] { width: 90px; border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 2px 6px; background: var(--vp-c-bg); color: var(--vp-c-text-1); }
.out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 16px; }
.out div { border: 1px solid var(--vp-c-divider); border-radius: 10px; padding: 8px 10px; background: var(--vp-c-bg); display: flex; flex-direction: column; }
.out span { font-size: 12px; color: var(--vp-c-text-2); }
.out strong { font-size: 18px; font-variant-numeric: tabular-nums; }
.out .good { border-color: var(--vp-c-success-1); background: var(--vp-c-success-soft); }
.out .ok { border-color: var(--vp-c-warning-1); background: var(--vp-c-warning-soft); }
.out .bad { border-color: var(--vp-c-danger-1); background: var(--vp-c-danger-soft); }
.verdict { margin: 12px 0 4px !important; font-size: 14px; }
.fine { margin: 0 !important; font-size: 12px; color: var(--vp-c-text-2); }
</style>
