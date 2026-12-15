import type { VerbalBank } from './generator'

/**
 * German verbal reasoning items, written natively for this project (not a
 * translation of the English items). They follow the ICAR verbal reasoning
 * item *type* only; no ICAR item is reproduced (ADR-0009).
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: VerbalBank = {
  practice: [
    {
      id: 'vr-de-p1',
      type: 'analogy',
      text: 'Handschuh verhält sich zu Hand wie Mütze zu …',
      correct: 'Kopf',
      distractors: ['Schal', 'Ohr', 'Winter', 'Haar', 'Hut'],
    },
  ],
  items: [
    {
      id: 'vr-de-01',
      type: 'analogy',
      text: 'Wolle verhält sich zu Schaf wie Honig zu …',
      correct: 'Biene',
      distractors: ['Blume', 'Bär', 'Wabe', 'Imker', 'Zucker'],
    },
    {
      id: 'vr-de-02',
      type: 'analogy',
      text: 'Bäcker verhält sich zu Brot wie Schreiner zu …',
      correct: 'Tisch',
      distractors: ['Holz', 'Säge', 'Werkstatt', 'Maurer', 'Wald'],
    },
    {
      id: 'vr-de-03',
      type: 'number',
      text: 'Eier gibt es nur in Schachteln zu 6 Stück. Mia backt 5 Kuchen und braucht für jeden Kuchen 4 Eier. Wie viele Schachteln muss sie mindestens kaufen?',
      correct: '4',
      distractors: ['3', '5', '6', '20', '24'],
    },
    {
      id: 'vr-de-04',
      type: 'deduction',
      text: 'Kein Reptil hat Federn. Ein Gecko ist ein Reptil. Welche Aussage folgt daraus sicher?',
      correct: 'Ein Gecko hat keine Federn.',
      distractors: [
        'Ein Gecko hat Federn.',
        'Manche Reptilien haben Federn.',
        'Alle Tiere ohne Federn sind Reptilien.',
        'Ein Gecko ist ein Vogel.',
        'Das lässt sich nicht sagen.',
      ],
    },
    {
      id: 'vr-de-05',
      type: 'vocabulary',
      text: 'Der Zeuge gab nur eine vage Beschreibung des Täters, sodass die Polizei kaum etwas damit anfangen konnte. „vage“ bedeutet hier am ehesten …',
      correct: 'ungenau',
      distractors: ['ausführlich', 'falsch', 'mutig', 'schriftlich', 'überraschend'],
    },
    {
      id: 'vr-de-06',
      type: 'deduction',
      text: 'Bei einem Wettlauf kommt Emil vor Frida ins Ziel, aber nach Greta. Hanna kommt direkt nach Frida ins Ziel. Niemand kommt gleichzeitig an. Wer belegt den zweiten Platz?',
      correct: 'Emil',
      distractors: ['Greta', 'Frida', 'Hanna', 'Greta oder Emil', 'Das lässt sich nicht bestimmen'],
    },
    {
      id: 'vr-de-07',
      type: 'number',
      text: 'Ein Film beginnt um 19:50 Uhr und dauert 1 Stunde und 45 Minuten. Um wie viel Uhr endet er?',
      correct: '21:35 Uhr',
      distractors: ['20:35 Uhr', '21:05 Uhr', '21:25 Uhr', '21:45 Uhr', '22:35 Uhr'],
    },
    {
      id: 'vr-de-08',
      type: 'deduction',
      text: 'Immer wenn die Ampel rot ist, hält der Bus an. Der Bus hält nicht an. Was folgt daraus sicher?',
      correct: 'Die Ampel ist nicht rot.',
      distractors: [
        'Die Ampel ist rot.',
        'Die Ampel ist grün.',
        'Der Bus fährt zu schnell.',
        'Es gibt dort keine Ampel.',
        'Das lässt sich nicht sagen.',
      ],
    },
    {
      id: 'vr-de-09',
      type: 'vocabulary',
      text: 'Die Ministerin äußerte sich nur zurückhaltend zu den Plänen und vermied jede klare Festlegung. „zurückhaltend“ bedeutet hier am ehesten …',
      correct: 'vorsichtig und unverbindlich',
      distractors: ['begeistert', 'verärgert', 'ausführlich', 'spöttisch', 'verspätet'],
    },
    {
      id: 'vr-de-10',
      type: 'analogy',
      text: 'Durst verhält sich zu Trinken wie Müdigkeit zu …',
      correct: 'Schlafen',
      distractors: ['Gähnen', 'Bett', 'Nacht', 'Arbeiten', 'Wachen'],
    },
    {
      id: 'vr-de-11',
      type: 'number',
      text: 'Ein Drittel einer Zahl ist um 4 größer als ein Viertel derselben Zahl. Wie heißt die Zahl?',
      correct: '48',
      distractors: ['12', '16', '24', '36', '60'],
    },
    {
      id: 'vr-de-12',
      type: 'deduction',
      text: 'In einer Klasse mit 20 Kindern spielen 12 Fußball und 9 Handball. 4 Kinder spielen keine dieser beiden Sportarten. Wie viele Kinder spielen beides?',
      correct: '5',
      distractors: ['1', '3', '4', '7', '9'],
    },
  ],
}
