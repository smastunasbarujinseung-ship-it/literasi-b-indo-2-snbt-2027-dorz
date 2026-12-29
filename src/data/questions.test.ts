import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, PASSAGES, VIEW_MOTIVATIONS } from './questions';

test('exact PDF structure parity: 6 shared passages and 30 sequential questions', () => {
  assert.equal(PASSAGES.length, 6);
  assert.equal(ALL_QUESTIONS.length, 30);

  PASSAGES.forEach((passage, idx) => {
    assert.equal(passage.questions.length, 5, `${passage.label} must have exactly 5 questions`);
    const expectedStart = idx * 5 + 1;
    passage.questions.forEach((q, qi) => {
      assert.equal(q.number, expectedStart + qi);
      assert.equal(q.options.length, 5);
      assert.deepEqual(
        q.options.map((o) => o.key),
        ['A', 'B', 'C', 'D', 'E']
      );
      assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctOption));
      assert.ok(q.explanation.formal.length > 40);
      assert.ok(q.explanation.fastStrategy.length > 20);
      assert.ok(q.explanation.snbtTip.length > 15);
      assert.ok(q.irt.a > 0 && q.irt.c >= 0 && q.irt.c < 0.5);
      (['A', 'B', 'C', 'D', 'E'] as const).forEach((key) => {
        assert.ok(q.explanation.distractors[key].length > 5);
      });
    });
  });
});

test('every passage and view has a distinct motivational footer quote', () => {
  const quotes = [
    VIEW_MOTIVATIONS.cover,
    VIEW_MOTIVATIONS.dashboard,
    VIEW_MOTIVATIONS.results,
    ...PASSAGES.map((p) => p.motivation),
  ];
  const unique = new Set(quotes);
  assert.equal(unique.size, quotes.length);
});

test('bolded text references exist for PDF-matched reference questions (Q9, Q16, Q25, Q26)', () => {
  const teks2Bold = PASSAGES[1].paragraphs[3].segments.some((s) => s.bold && s.text.includes('pihak pengembang'));
  const teks4Bold = PASSAGES[3].paragraphs[3].segments.some((s) => s.bold && s.text.includes('gantung mikrofon'));
  const teks5Bold = PASSAGES[4].paragraphs[2].segments.some((s) => s.bold && s.text.includes('memantik'));
  const teks6Bold = PASSAGES[5].paragraphs[2].segments.some((s) => s.bold && s.text.length > 40);

  assert.equal(teks2Bold, true);
  assert.equal(teks4Bold, true);
  assert.equal(teks5Bold, true);
  assert.equal(teks6Bold, true);
});
