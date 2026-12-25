<script setup lang="ts">
// <WorkshopKit kit="01-foundations" :files="['worksheet.md']" /> — card pointing at the workshop's
// templates on GitHub, plus how to copy them into your own private notes.
import { computed } from 'vue'
import { useData } from 'vitepress'

const props = withDefaults(defineProps<{ kit: string; files?: string[] }>(), { files: () => [] })
const { theme } = useData()
const repo = computed(
  () => (theme.value.courseRepo as string) || 'https://github.com/YOUR-USER/business-development-course',
)
const tree = computed(() => `${repo.value}/tree/main/workshops/${props.kit}`)
const fileUrl = (f: string) => `${repo.value}/blob/main/workshops/${props.kit}/${f}`
</script>

<template>
  <div class="kit">
    <div class="h">🛠️ Workshop kit: <code>workshops/{{ kit }}</code></div>
    <div class="links">
      <a :href="tree" target="_blank" rel="noopener">Browse the kit on GitHub ↗</a>
    </div>
    <ul v-if="files.length" class="files">
      <li v-for="f in files" :key="f">
        <a :href="fileUrl(f)" target="_blank" rel="noopener"><code>{{ f }}</code></a>
      </li>
    </ul>
    <pre><code># copy the templates into your own (private) workspace
cp -r workshops/{{ kit }} ~/bd-notes/{{ kit }}</code></pre>
  </div>
</template>

<style scoped>
.kit {
  margin: 20px 0;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.h {
  font-weight: 600;
}
.links {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  margin: 6px 0 6px;
  font-size: 14px;
}
.files {
  margin: 4px 0 10px !important;
  padding-left: 20px !important;
  font-size: 14px;
}
.files li {
  margin: 2px 0 !important;
}
pre {
  margin: 0 !important;
  padding: 10px 14px !important;
  border-radius: 8px;
  background: var(--vp-code-block-bg) !important;
  font-size: 13px;
}
</style>
