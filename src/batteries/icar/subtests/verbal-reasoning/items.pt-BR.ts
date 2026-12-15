import type { VerbalBank } from './generator'

/**
 * Brazilian Portuguese verbal reasoning items, written for this project (adapted to
 * the language and culture, not a literal translation of the English items).
 * They follow the ICAR verbal reasoning item *type* only; no ICAR item is
 * reproduced (ADR-0009).
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: VerbalBank = {
  practice: [
    {
      id: 'vr-ptbr-p1',
      type: 'analogy',
      text: 'Luva está para mão assim como bota está para …',
      correct: 'pé',
      distractors: [
        'perna',
        'sapato',
        'meia',
        'dedo',
        'andar',
      ],
    },
  ],
  items: [
    {
      id: 'vr-ptbr-01',
      type: 'analogy',
      text: 'Pena está para pássaro assim como escama está para …',
      correct: 'peixe',
      distractors: [
        'pássaro',
        'pelo',
        'ninho',
        'peso',
        'água',
      ],
    },
    {
      id: 'vr-ptbr-02',
      type: 'analogy',
      text: 'Escritor está para romance assim como compositor está para …',
      correct: 'sinfonia',
      distractors: [
        'orquestra',
        'piano',
        'maestro',
        'poema',
        'pintor',
      ],
    },
    {
      id: 'vr-ptbr-03',
      type: 'number',
      text: 'Pães de queijo são vendidos só em pacotes de 6. Júlia precisa de 32 pães de queijo para uma festa. Qual é o menor número de pacotes que ela precisa comprar?',
      correct: '6',
      distractors: [
        '4',
        '5',
        '7',
        '26',
        '192',
      ],
    },
    {
      id: 'vr-ptbr-04',
      type: 'deduction',
      text: 'Todos os sócios do clube de xadrez também tocam na fanfarra da escola. Rafael não toca na fanfarra da escola. Qual afirmação é necessariamente verdadeira?',
      correct: 'Rafael não é sócio do clube de xadrez.',
      distractors: [
        'Rafael é sócio do clube de xadrez.',
        'Rafael não sabe jogar xadrez.',
        'Rafael não toca nenhum instrumento.',
        'Ninguém da fanfarra joga xadrez.',
        'Todos da fanfarra são sócios do clube de xadrez.',
      ],
    },
    {
      id: 'vr-ptbr-05',
      type: 'vocabulary',
      text: 'As regras do jogo eram tão ambíguas que cada jogador as entendia de um jeito. Nesta frase, “ambíguas” quer dizer mais precisamente …',
      correct: 'que admitem mais de um sentido',
      distractors: [
        'muito longas',
        'escritas com cuidado',
        'fáceis de seguir',
        'escritas em outra língua',
        'aplicadas com rigor',
      ],
    },
    {
      id: 'vr-ptbr-06',
      type: 'deduction',
      text: 'Numa corrida, Bruno chega antes de Carla, mas depois de Davi. Elisa chega logo depois de Carla. Ninguém chega ao mesmo tempo. Quem fica em segundo lugar?',
      correct: 'Bruno',
      distractors: [
        'Davi',
        'Carla',
        'Elisa',
        'Davi ou Bruno',
        'Não é possível determinar',
      ],
    },
    {
      id: 'vr-ptbr-07',
      type: 'number',
      text: 'Um voo sai às 22h50 e dura 3 horas e 25 minutos. A que horas ele chega, no mesmo fuso horário?',
      correct: '2h15',
      distractors: [
        '1h15',
        '1h25',
        '2h05',
        '2h25',
        '3h15',
      ],
    },
    {
      id: 'vr-ptbr-08',
      type: 'deduction',
      text: 'Sempre que falta luz, o alarme da loja dispara. Hoje o alarme não disparou. O que se pode concluir com certeza?',
      correct: 'Hoje não faltou luz.',
      distractors: [
        'Hoje faltou luz.',
        'Pode ter faltado luz ou não.',
        'O alarme está quebrado.',
        'A loja estava fechada.',
        'Amanhã vai faltar luz.',
      ],
    },
    {
      id: 'vr-ptbr-09',
      type: 'vocabulary',
      text: 'Depois de meses de seca, a chuva rápida trouxe um alívio efêmero aos agricultores: dois dias depois, a terra já estava seca de novo. Nesta frase, “efêmero” quer dizer mais precisamente …',
      correct: 'passageiro',
      distractors: [
        'enorme',
        'inesperado',
        'merecido',
        'perigoso',
        'definitivo',
      ],
    },
    {
      id: 'vr-ptbr-10',
      type: 'analogy',
      text: 'Seca está para água assim como escuridão está para …',
      correct: 'luz',
      distractors: [
        'noite',
        'sombra',
        'medo',
        'olhos',
        'céu',
      ],
    },
    {
      id: 'vr-ptbr-11',
      type: 'number',
      text: 'A metade de um número é 6 a mais que a quarta parte desse mesmo número. Que número é esse?',
      correct: '24',
      distractors: [
        '6',
        '12',
        '18',
        '30',
        '36',
      ],
    },
    {
      id: 'vr-ptbr-12',
      type: 'deduction',
      text: 'Num grupo de 30 pessoas, 18 gostam de café e 15 gostam de chá. Quatro pessoas não gostam de nenhum dos dois. Quantas pessoas gostam de café e de chá?',
      correct: '7',
      distractors: [
        '3',
        '4',
        '5',
        '11',
        '15',
      ],
    },
  ],
}
