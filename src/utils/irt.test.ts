import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCompetency,
  estimateThetaEAP,
  evaluateTryOut,
  probability3PL,
  thetaToScore200to800,
} from './irt';
import { ALL_QUESTIONS, PASSAGES } from '../data/questions';
import { OptionKey } from '../types/exam';

test('probability3PL increases monotonically with theta', () => {
  const params = { a: 1.2, b: 0.0, c: 0.2 };
  const pLow = probability3PL(-2, params);
  const pMid = probability3PL(0, params);
  const pHigh = probability3PL(2, params);
  assert.ok(pLow > 0.2 && pLow < pMid);
  assert.ok(pMid > pLow && pMid < pHigh);
  assert.ok(pHigh > pMid && pHigh < 1.0);
});

test('all-wrong gives exactly 200 and all-correct gives exactly 800', () => {
  const allCorrect: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) {
    allCorrect[q.number] = q.correctOption;
  }

  const minRes = evaluateTryOut(ALL_QUESTIONS, PASSAGES, {}, 600);
  const maxRes = evaluateTryOut(ALL_QUESTIONS, PASSAGES, allCorrect, 600);

  assert.equal(minRes.irtScore, 200);
  assert.equal(minRes.correct, 0);
  assert.equal(minRes.unanswered, 30);
  assert.equal(minRes.category, 'Perlu Peningkatan');

  assert.equal(maxRes.irtScore, 800);
  assert.equal(maxRes.correct, 30);
  assert.equal(maxRes.unanswered, 0);
  assert.equal(maxRes.category, 'Unggul');
});

test('IRT score weights harder questions higher than easier questions', () => {
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyOnly: Record<number, OptionKey> = {};
  const hardOnly: Record<number, OptionKey> = {};

  for (const q of sortedByDiff.slice(0, 10)) {
    easyOnly[q.number] = q.correctOption;
  }
  for (const q of sortedByDiff.slice(-10)) {
    hardOnly[q.number] = q.correctOption;
  }

  const easyTheta = estimateThetaEAP(ALL_QUESTIONS, easyOnly).theta;
  const hardTheta = estimateThetaEAP(ALL_QUESTIONS, hardOnly).theta;

  assert.ok(
    hardTheta > easyTheta,
    `Expected hardTheta (${hardTheta}) > easyTheta (${easyTheta})`
  );

  const easyScore = thetaToScore200to800(easyTheta, ALL_QUESTIONS);
  const hardScore = thetaToScore200to800(hardTheta, ALL_QUESTIONS);
  assert.ok(hardScore > easyScore);
});

test('IRT scoring is strictly deterministic', () => {
  const sample: Record<number, OptionKey> = {};
  ALL_QUESTIONS.slice(0, 18).forEach((q) => {
    sample[q.number] = q.correctOption;
  });
  const run1 = evaluateTryOut(ALL_QUESTIONS, PASSAGES, sample, 1200, '2026-12-29T00:00:00Z');
  const run2 = evaluateTryOut(ALL_QUESTIONS, PASSAGES, sample, 1200, '2026-12-29T00:00:00Z');
  assert.equal(run1.irtScore, run2.irtScore);
  assert.equal(run1.theta, run2.theta);
  assert.equal(run1.standardError, run2.standardError);
});

test('classifyCompetency handles all 5 thresholds accurately', () => {
  assert.equal(classifyCompetency(200), 'Perlu Peningkatan');
  assert.equal(classifyCompetency(450), 'Berkembang');
  assert.equal(classifyCompetency(550), 'Baik');
  assert.equal(classifyCompetency(650), 'Sangat Baik');
  assert.equal(classifyCompetency(750), 'Unggul');
});
