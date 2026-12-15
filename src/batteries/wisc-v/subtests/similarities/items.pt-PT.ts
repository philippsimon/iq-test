import type { SimilaritiesBank } from './generator'

/**
 * European Portuguese similarities items, written for this project (adapted to
 * the language and culture, not a literal translation of the English items,
 * not taken from any published test).
 * Distractor order: difference, superficial feature, property of only one word.
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: SimilaritiesBank = {
  practice: [
    {
      id: 'sim-ptpt-p1',
      words: ['cenoura', 'batata'],
      correct: 'As duas são legumes.',
      distractors: [
        'A cenoura é mais comprida do que a batata.',
        'As duas cabem num cesto.',
        'A cenoura é cor de laranja.',
      ],
    },
    {
      id: 'sim-ptpt-p2',
      words: ['martelo', 'serrote'],
      correct: 'Os dois são ferramentas.',
      distractors: [
        'Com o martelo bate-se, com o serrote corta-se.',
        'Os dois costumam estar guardados na garagem.',
        'O serrote tem dentes.',
      ],
    },
  ],
  items: [
    {
      id: 'sim-ptpt-01',
      words: ['autocarro', 'comboio'],
      correct: 'Os dois são veículos que transportam pessoas.',
      distractors: [
        'O autocarro é mais curto do que o comboio.',
        'Os dois têm janelas.',
        'O comboio anda sobre carris.',
      ],
    },
    {
      id: 'sim-ptpt-02',
      words: ['morango', 'cereja'],
      correct: 'Os dois são frutos.',
      distractors: [
        'O morango é maior do que a cereja.',
        'Os dois são vermelhos.',
        'A cereja tem caroço.',
      ],
    },
    {
      id: 'sim-ptpt-03',
      words: ['colher', 'garfo'],
      correct: 'Os dois servem para comer.',
      distractors: [
        'Com a colher pode comer-se sopa, com o garfo não.',
        'Os dois são brilhantes.',
        'O garfo tem dentes.',
      ],
    },
    {
      id: 'sim-ptpt-04',
      words: ['águia', 'pardal'],
      correct: 'Os dois são aves.',
      distractors: [
        'A águia é muito maior do que o pardal.',
        'Os dois podem pousar num ramo.',
        'A águia caça outros animais.',
      ],
    },
    {
      id: 'sim-ptpt-05',
      words: ['cama', 'sofá'],
      correct: 'Os dois são móveis.',
      distractors: [
        'A cama fica no quarto, o sofá fica na sala.',
        'Os dois são macios.',
        'É na cama que se dorme à noite.',
      ],
    },
    {
      id: 'sim-ptpt-06',
      words: ['tambor', 'trompete'],
      correct: 'Os dois são instrumentos musicais.',
      distractors: [
        'No tambor bate-se, no trompete sopra-se.',
        'Os dois fazem barulho.',
        'O trompete é feito de metal.',
      ],
    },
    {
      id: 'sim-ptpt-07',
      words: ['sal', 'pimenta'],
      correct: 'Os dois servem para temperar a comida.',
      distractors: [
        'O sal é branco e a pimenta é escura.',
        'Os dois vêm em frasquinhos.',
        'O sal pode vir do mar.',
      ],
    },
    {
      id: 'sim-ptpt-08',
      words: ['rio', 'lago'],
      correct: 'Os dois são massas de água.',
      distractors: [
        'O rio corre, mas o lago fica parado.',
        'Os dois aparecem no mapa.',
        'O rio desagua no mar.',
      ],
    },
    {
      id: 'sim-ptpt-09',
      words: ['cobre', 'ferro'],
      correct: 'Os dois são metais.',
      distractors: [
        'O cobre é avermelhado e o ferro é cinzento.',
        'Os dois são pesados.',
        'O ferro pode enferrujar.',
      ],
    },
    {
      id: 'sim-ptpt-10',
      words: ['coração', 'pulmões'],
      correct: 'Os dois são órgãos do corpo.',
      distractors: [
        'Temos um coração, mas dois pulmões.',
        'Os dois ficam no peito.',
        'O coração bombeia o sangue.',
      ],
    },
    {
      id: 'sim-ptpt-11',
      words: ['termómetro', 'régua'],
      correct: 'Os dois servem para medir coisas.',
      distractors: [
        'A régua é plana, mas o termómetro não.',
        'Os dois têm números escritos.',
        'O termómetro mostra a temperatura.',
      ],
    },
    {
      id: 'sim-ptpt-12',
      words: ['carta', 'telefonema'],
      correct: 'Os dois são formas de enviar uma mensagem a alguém.',
      distractors: [
        'O telefonema é mais rápido do que a carta.',
        'Os dois podem trazer boas notícias.',
        'A carta precisa de selo.',
      ],
    },
    {
      id: 'sim-ptpt-13',
      words: ['sol', 'fogueira'],
      correct: 'Os dois libertam calor e luz.',
      distractors: [
        'A fogueira pode ser apagada, o sol não.',
        'Os dois parecem amarelos.',
        'O sol está no céu.',
      ],
    },
    {
      id: 'sim-ptpt-14',
      words: ['relógio', 'calendário'],
      correct: 'Os dois ajudam a acompanhar a passagem do tempo.',
      distractors: [
        'O relógio mostra as horas, o calendário mostra os dias.',
        'Os dois podem estar pendurados na parede.',
        'O relógio tem ponteiros.',
      ],
    },
    {
      id: 'sim-ptpt-15',
      words: ['ponte', 'túnel'],
      correct: 'Os dois permitem passar um obstáculo para chegar a outro sítio.',
      distractors: [
        'A ponte passa por cima e o túnel passa por baixo.',
        'Os dois são feitos de betão.',
        'O túnel é escuro por dentro.',
      ],
    },
    {
      id: 'sim-ptpt-16',
      words: ['professor', 'livro'],
      correct: 'Os dois são fontes de conhecimento.',
      distractors: [
        'O professor fala, o livro não.',
        'Os dois encontram-se na escola.',
        'O livro tem páginas.',
      ],
    },
    {
      id: 'sim-ptpt-17',
      words: ['vacina', 'capacete'],
      correct: 'Os dois protegem-nos de algum mal.',
      distractors: [
        'A vacina entra no corpo, o capacete usa-se por fora.',
        'Os dois podem ser um pouco incómodos.',
        'O capacete usa-se na cabeça.',
      ],
    },
    {
      id: 'sim-ptpt-18',
      words: ['semente', 'ovo'],
      correct: 'Os dois são o início de uma nova vida.',
      distractors: [
        'A semente é semeada, o ovo é posto.',
        'Os dois podem ser pequenos e redondos.',
        'O ovo tem casca.',
      ],
    },
    {
      id: 'sim-ptpt-19',
      words: ['raiz', 'alicerce'],
      correct: 'Os dois seguram algo e mantêm-no firme por baixo.',
      distractors: [
        'A raiz cresce, o alicerce é construído.',
        'Os dois estão escondidos debaixo da terra.',
        'O alicerce é feito de pedra.',
      ],
    },
    {
      id: 'sim-ptpt-20',
      words: ['recordação', 'fotografia'],
      correct: 'As duas guardam algo do passado.',
      distractors: [
        'Pode segurar-se uma fotografia, mas não uma recordação.',
        'As duas podem desvanecer-se com o tempo.',
        'A fotografia é tirada com uma máquina fotográfica.',
      ],
    },
    {
      id: 'sim-ptpt-21',
      words: ['promessa', 'contrato'],
      correct: 'Os dois são compromissos de fazer alguma coisa.',
      distractors: [
        'A promessa é dita, o contrato é escrito.',
        'Os dois podem envolver dinheiro.',
        'O contrato tem de ser assinado.',
      ],
    },
    {
      id: 'sim-ptpt-22',
      words: ['eco', 'reflexo'],
      correct: 'Os dois são algo que uma superfície devolve.',
      distractors: [
        'O eco ouve-se, o reflexo vê-se.',
        'Os dois podem surpreender.',
        'O eco ouve-se muito nas montanhas.',
      ],
    },
    {
      id: 'sim-ptpt-23',
      words: ['coragem', 'paciência'],
      correct: 'As duas são boas qualidades do carácter de uma pessoa.',
      distractors: [
        'Coragem é agir, paciência é esperar.',
        'As duas são difíceis de ver por fora.',
        'A coragem ajuda quando há perigo.',
      ],
    },
    {
      id: 'sim-ptpt-24',
      words: ['liberdade', 'justiça'],
      correct: 'As duas são valores que uma sociedade justa procura proteger.',
      distractors: [
        'A liberdade tem a ver com escolha, a justiça tem a ver com equidade.',
        'As duas são palavras usadas em discursos.',
        'A justiça é decidida em tribunal.',
      ],
    },
  ],
}
