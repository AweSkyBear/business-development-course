<script setup lang="ts">
/**
 * <FunnelMath /> — reverse-funnel calculator: from a revenue target back to weekly activity.
 * Optional props set starting values, e.g. <FunnelMath :target="500000" :deal="25000" />.
 */
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    target?: number; deal?: number; win?: number; oppRate?: number; meetingRate?: number; replyRate?: number
    weeks?: number; title?: string
  }>(),
  { target: 600000, deal: 30000, win: 25, oppRate: 50, meetingRate: 40, replyRate: 8, weeks: 46, title: 'Reverse funnel: from target to weekly activity' },
)

const target = ref(props.target)
const deal = ref(props.deal)
const win = ref(props.win)
const oppRate = ref(props.oppRate)
const meetingRate = ref(props.meetingRate)
const replyRate = ref(props.replyRate)
const weeks = ref(props.weeks)

const safe = (a: number, b: number) => (b > 0 ? a / b : Infinity)
const deals = computed(() => Math.ceil(safe(target.value, deal.value)))
const opps = computed(() => Math.ceil(safe(deals.value, win.value / 100)))
const meetings = computed(() => Math.ceil(safe(opps.value, oppRate.value / 100)))
const replies = computed(() => Math.ceil(safe(meetings.value, meetingRate.value / 100)))
const touches = computed(() => Math.ceil(safe(replies.value, replyRate.value / 100)))
const perWeek = (n: number) => (weeks.value > 0 && Number.isFinite(n) ? (n / weeks.value).toFixed(1) : '∞')
const fmt = (n: number) => (Number.isFinite(n) ? n.toLocaleString('en-US') : '∞')

const stages = computed(() => [
  { label: 'Prospects contacted', n: touches.value, hint: `reply rate ${replyRate.value}%` },
  { label: 'Positive replies', n: replies.value, hint: `→ meeting ${meetingRate.value}%` },
  { label: 'Discovery meetings', n: meetings.value, hint: `→ qualified ${oppRate.value}%` },
  { label: 'Qualified opportunities', n: opps.value, hint: `win rate ${win.value}%` },
  { label: 'Closed-won deals', n: deals.value, hint: `× ${deal.value.toLocaleString('en-US')} avg` },
])
const max = computed(() => Math.max(1, ...stages.value.map((s) => (Number.isFinite(s.n) ? s.n : 0))))
</script>

<template>
  <section class="fm">
    <header><span class="badge">CALCULATOR</span><strong>{{ title }}</strong></header>
    <div class="inputs">
      <label>Annual new revenue target<input type="number" min="0" step="10000" v-model.number="target" /></label>
      <label>Average deal size (ACV)<input type="number" min="1" step="1000" v-model.number="deal" /></label>
      <label>Win rate %<input type="number" min="1" max="100" v-model.number="win" /></label>
      <label>Meeting → qualified opp %<input type="number" min="1" max="100" v-model.number="oppRate" /></label>
      <label>Reply → meeting %<input type="number" min="1" max="100" v-model.number="meetingRate" /></label>
      <label>Outreach reply rate %<input type="number" min="0.1" max="100" step="0.5" v-model.number="replyRate" /></label>
      <label>Selling weeks per year<input type="number" min="1" max="52" v-model.number="weeks" /></label>
    </div>
    <div class="funnel">
      <div v-for="s in stages" :key="s.label" class="stage">
        <span class="lbl">{{ s.label }}</span>
        <span class="bar"><span :style="{ width: (Number.isFinite(s.n) ? Math.max(2, Math.sqrt(s.n / max) * 100) : 100) + '%' }" /></span>
        <span class="n">{{ fmt(s.n) }}</span>
        <span class="wk">{{ perWeek(s.n) }} / wk</span>
        <span class="hint">{{ s.hint }}</span>
      </div>
    </div>
    <p class="fine">Work backwards: deals = target ÷ deal size, then divide by each conversion rate. Bars use a square-root scale so small stages stay visible. Improving any one rate by a few points often beats doing more activity.</p>
  </section>
</template>

<style scoped>
.fm { margin: 24px 0; border: 1px solid var(--vp-c-divider); border-radius: 14px; padding: 14px 18px; background: var(--vp-c-bg-soft); }
header { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; }
.badge { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; background: #f59e0b; color: #fff; padding: 2px 8px; border-radius: 999px; }
.inputs { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px 14px; }
label { font-size: 12.5px; color: var(--vp-c-text-2); display: flex; flex-direction: column; gap: 3px; }
input { border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 3px 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 14px; }
.funnel { margin-top: 16px; display: grid; gap: 6px; }
.stage { display: grid; grid-template-columns: 170px 1fr 70px 70px; gap: 10px; align-items: center; font-size: 13.5px; }
.stage .hint { grid-column: 2 / -1; font-size: 11.5px; color: var(--vp-c-text-3); margin-top: -4px; }
.bar { height: 14px; border-radius: 6px; background: var(--vp-c-default-soft); overflow: hidden; }
.bar > span { display: block; height: 100%; background: linear-gradient(90deg, var(--vp-c-brand-1), #f59e0b); transition: width 0.3s; }
.n { text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
.wk { text-align: right; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.fine { margin: 12px 0 0 !important; font-size: 12px; color: var(--vp-c-text-2); }
@media (max-width: 560px) { .stage { grid-template-columns: 1fr 60px 60px; } .stage .bar { display: none; } .stage .hint { grid-column: 1 / -1; } }
</style>
