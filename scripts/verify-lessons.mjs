// Checks that every lesson in docs/.vitepress/course.ts exists, every module has a SPEC.md,
// every lesson contains the required building blocks, and every workshop has its kit.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const src = readFileSync('docs/.vitepress/course.ts', 'utf8')
const modules = [
  ...src.matchAll(/id: '(\d\d)',[\s\S]*?base: '([^']+)',[\s\S]*?(?:workshop: '([^']+)',[\s\S]*?)?lessons: \[([\s\S]*?)\n    \]/g),
].map((m) => ({ id: m[1], base: m[2], workshop: m[3], slugs: [...m[4].matchAll(/slug: '([^']+)'/g)].map((s) => s[1]) }))

let problems = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}

for (const m of modules) {
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(`${dir}SPEC.md missing`)
  if (m.workshop && !existsSync(join('workshops', m.workshop, 'README.md'))) warn(`workshops/${m.workshop}/README.md missing`)
  for (const slug of m.slugs) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    const isLesson = /^\d\d-/.test(slug)
    if (isLesson) {
      if (!t.includes('<SequencePlayer')) warn(`${file}: no <SequencePlayer> walkthrough`)
      if (!t.includes('<Quiz')) warn(`${file}: no <Quiz>`)
      if (!/## Key takeaways/i.test(t)) warn(`${file}: no "Key takeaways" section`)
      const words = t.split(/\s+/).length
      if (words < 900) warn(`${file}: only ${words} words`)
    }
    // apostrophes inside component attributes break the Vue template
    for (const block of t.matchAll(/<(SequencePlayer|Quiz)[\s\S]*?\/>/g)) {
      if (/[a-z]'[a-z]/i.test(block[0].replace(/'(?:[^'\\\n]|\\.)*'/g, '""'))) warn(`${file}: possible unescaped apostrophe in <${block[1]}>`)
      if (/\n\s*\n/.test(block[0])) warn(`${file}: blank line inside <${block[1]}>`)
    }
    if (slug === 'workshop' && !t.includes('<WorkshopKit')) warn(`${file}: no <WorkshopKit>`)
  }
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules look complete`)
process.exit(problems ? 1 : 0)
