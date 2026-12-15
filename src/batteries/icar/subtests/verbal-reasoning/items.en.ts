import type { VerbalBank } from './generator'

/**
 * English verbal reasoning items, written for this project. They follow the
 * ICAR verbal reasoning item *type* only; no ICAR item is reproduced (ADR-0009).
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: VerbalBank = {
  practice: [
    {
      id: 'vr-en-p1',
      type: 'analogy',
      text: 'Glove is to hand as boot is to …',
      correct: 'foot',
      distractors: ['leg', 'shoe', 'sock', 'toe', 'walk'],
    },
  ],
  items: [
    {
      id: 'vr-en-01',
      type: 'analogy',
      text: 'Feather is to bird as scale is to …',
      correct: 'fish',
      distractors: ['bird', 'fur', 'nest', 'weight', 'water'],
    },
    {
      id: 'vr-en-02',
      type: 'analogy',
      text: 'Author is to novel as composer is to …',
      correct: 'symphony',
      distractors: ['orchestra', 'piano', 'conductor', 'poem', 'painter'],
    },
    {
      id: 'vr-en-03',
      type: 'number',
      text: 'Pens are sold only in packs of 4. Tom needs 18 pens. What is the smallest number of packs he must buy?',
      correct: '5',
      distractors: ['3', '4', '6', '14', '72'],
    },
    {
      id: 'vr-en-04',
      type: 'deduction',
      text: 'Every member of the chess club also plays in the school orchestra. Lena does not play in the school orchestra. Which statement must be true?',
      correct: 'Lena is not a member of the chess club.',
      distractors: [
        'Lena is a member of the chess club.',
        'Lena cannot play chess.',
        'Lena does not play any instrument.',
        'Nobody in the orchestra plays chess.',
        'Everyone in the orchestra is in the chess club.',
      ],
    },
    {
      id: 'vr-en-05',
      type: 'vocabulary',
      text: 'The instructions were so ambiguous that every reader understood them differently. In this sentence, “ambiguous” most nearly means …',
      correct: 'open to more than one meaning',
      distractors: ['very long', 'carefully written', 'easy to follow', 'written in a foreign language', 'strictly enforced'],
    },
    {
      id: 'vr-en-06',
      type: 'deduction',
      text: 'Ana is taller than Ben. Ben is taller than Cleo. Dan is shorter than Cleo. Who is the second shortest?',
      correct: 'Cleo',
      distractors: ['Ana', 'Ben', 'Dan', 'Ben and Cleo are the same height', 'It cannot be determined'],
    },
    {
      id: 'vr-en-07',
      type: 'number',
      text: 'A train leaves at 9:40 and the journey takes 2 hours and 35 minutes. At what time does it arrive?',
      correct: '12:15',
      distractors: ['11:15', '11:55', '12:05', '12:25', '12:35'],
    },
    {
      id: 'vr-en-08',
      type: 'deduction',
      text: 'If it rains, the match is cancelled. The match was not cancelled. What follows?',
      correct: 'It did not rain.',
      distractors: [
        'It rained.',
        'It may or may not have rained.',
        'The match was played indoors.',
        'The match was postponed.',
        'It will rain after the match.',
      ],
    },
    {
      id: 'vr-en-09',
      type: 'vocabulary',
      text: 'After weeks of drought, the farmers welcomed the short rain shower as a reprieve. In this sentence, “reprieve” most nearly means …',
      correct: 'a temporary relief',
      distractors: ['a punishment', 'a warning', 'a harvest', 'a flood', 'a celebration'],
    },
    {
      id: 'vr-en-10',
      type: 'analogy',
      text: 'Drought is to water as famine is to …',
      correct: 'food',
      distractors: ['hunger', 'rain', 'desert', 'poverty', 'crops'],
    },
    {
      id: 'vr-en-11',
      type: 'number',
      text: 'Half of a number is 3 more than a quarter of the same number. What is the number?',
      correct: '12',
      distractors: ['3', '6', '8', '16', '24'],
    },
    {
      id: 'vr-en-12',
      type: 'deduction',
      text: 'Of five friends, exactly three own a bicycle and exactly two own a dog. Nobody who owns no bicycle owns a dog. How many of the friends own neither a bicycle nor a dog?',
      correct: '2',
      distractors: ['0', '1', '3', '4', '5'],
    },
  ],
}
