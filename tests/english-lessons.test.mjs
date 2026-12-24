import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('Faster English exposes complete day-wise lessons and all twelve tenses', async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  try {
    const { default: lessons } = await vite.ssrLoadModule('/src/englishLessons.js')
    assert.equal(lessons.length, 25)

    for (const [index, lesson] of lessons.entries()) {
      assert.ok(lesson.hindiSummary, `Day ${index + 1} needs a Hindi summary`)
      assert.ok(lesson.useCases.length, `Day ${index + 1} needs use cases`)
      assert.ok(lesson.patterns.length, `Day ${index + 1} needs sentence patterns`)
      assert.ok(lesson.examples.length >= 3, `Day ${index + 1} needs examples`)
      assert.ok(lesson.practice.length >= 5, `Day ${index + 1} needs at least five practice questions`)
      for (const [questionIndex, question] of lesson.practice.entries()) {
        assert.ok(question.question, `Day ${index + 1}, question ${questionIndex + 1} needs a prompt`)
        assert.ok(question.answer, `Day ${index + 1}, question ${questionIndex + 1} needs an answer`)
        assert.ok(question.explanation, `Day ${index + 1}, question ${questionIndex + 1} needs an explanation`)
      }
    }

    assert.deepEqual(
      lessons[16].patterns.slice(0, 12).map(pattern => pattern.label),
      [
        'Present simple', 'Present continuous', 'Present perfect', 'Present perfect continuous',
        'Past simple', 'Past continuous', 'Past perfect', 'Past perfect continuous',
        'Future simple', 'Future continuous', 'Future perfect', 'Future perfect continuous',
      ],
    )
    assert.ok(lessons[17].patterns.some(pattern => pattern.label === 'Negative passive'))
    assert.ok(lessons[18].patterns.some(pattern => pattern.label === 'WH-question / request'))
  } finally {
    await vite.close()
  }
})
