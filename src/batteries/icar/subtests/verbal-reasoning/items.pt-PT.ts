import type { VerbalBank } from './generator'

/**
 * European Portuguese verbal reasoning items, written for this project (adapted to
 * the language and culture, not a literal translation of the English items).
 * They follow the ICAR verbal reasoning item *type* only; no ICAR item is
 * reproduced (ADR-0009).
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: VerbalBank = {
  practice: [
    {
      id: 'vr-ptpt-p1',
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
      id: 'vr-ptpt-01',
      type: 'analogy',
      text: 'Pena está para ave assim como escama está para …',
      correct: 'peixe',
      distractors: [
        'ave',
        'pelo',
        'ninho',
        'peso',
        'água',
      ],
    },
    {
      id: 'vr-ptpt-02',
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
      id: 'vr-ptpt-03',
      type: 'number',
      text: 'Os pastéis de nata só se vendem em caixas de 6. A Inês precisa de 32 pastéis de nata para uma festa. Qual é o menor número de caixas que tem de comprar?',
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
      id: 'vr-ptpt-04',
      type: 'deduction',
      text: 'Todos os sócios do clube de xadrez também tocam na orquestra da escola. O Tomás não toca na orquestra da escola. Que afirmação é necessariamente verdadeira?',
      correct: 'O Tomás não é sócio do clube de xadrez.',
      distractors: [
        'O Tomás é sócio do clube de xadrez.',
        'O Tomás não sabe jogar xadrez.',
        'O Tomás não toca nenhum instrumento.',
        'Ninguém da orquestra joga xadrez.',
        'Todos os da orquestra são sócios do clube de xadrez.',
      ],
    },
    {
      id: 'vr-ptpt-05',
      type: 'vocabulary',
      text: 'As regras do jogo eram tão ambíguas que cada jogador as percebia de maneira diferente. Nesta frase, “ambíguas” significa mais precisamente …',
      correct: 'que admitem mais do que um sentido',
      distractors: [
        'muito longas',
        'escritas com cuidado',
        'fáceis de seguir',
        'escritas noutra língua',
        'aplicadas com rigor',
      ],
    },
    {
      id: 'vr-ptpt-06',
      type: 'deduction',
      text: 'Numa corrida, o Duarte chega antes da Carolina, mas depois do Afonso. A Beatriz chega logo a seguir à Carolina. Ninguém chega ao mesmo tempo. Quem fica em segundo lugar?',
      correct: 'Duarte',
      distractors: [
        'Afonso',
        'Carolina',
        'Beatriz',
        'Afonso ou Duarte',
        'Não é possível determinar',
      ],
    },
    {
      id: 'vr-ptpt-07',
      type: 'number',
      text: 'Um voo parte às 22h50 e dura 3 horas e 25 minutos. A que horas chega, no mesmo fuso horário?',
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
      id: 'vr-ptpt-08',
      type: 'deduction',
      text: 'Sempre que há um corte de luz, o alarme da loja dispara. Hoje o alarme não disparou. O que se pode concluir com certeza?',
      correct: 'Hoje não houve corte de luz.',
      distractors: [
        'Hoje houve um corte de luz.',
        'Pode ter havido um corte de luz ou não.',
        'O alarme está avariado.',
        'A loja estava fechada.',
        'Amanhã vai haver um corte de luz.',
      ],
    },
    {
      id: 'vr-ptpt-09',
      type: 'vocabulary',
      text: 'Depois de meses de seca, a chuva breve trouxe um alívio efémero aos agricultores: dois dias depois, a terra já estava outra vez seca. Nesta frase, “efémero” significa mais precisamente …',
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
      id: 'vr-ptpt-10',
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
      id: 'vr-ptpt-11',
      type: 'number',
      text: 'Metade de um número é mais 6 do que a quarta parte desse mesmo número. Qual é esse número?',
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
      id: 'vr-ptpt-12',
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
