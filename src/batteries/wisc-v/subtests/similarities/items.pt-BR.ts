import type { SimilaritiesBank } from './generator'

/**
 * Brazilian Portuguese similarities items, written for this project (adapted to
 * the language and culture, not a literal translation of the English items,
 * not taken from any published test).
 * Distractor order: difference, superficial feature, property of only one word.
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: SimilaritiesBank = {
  practice: [
    {
      id: 'sim-ptbr-p1',
      words: ['cenoura', 'batata'],
      correct: 'As duas são legumes.',
      distractors: [
        'A cenoura é mais comprida que a batata.',
        'As duas cabem numa cesta.',
        'A cenoura é laranja.',
      ],
    },
    {
      id: 'sim-ptbr-p2',
      words: ['martelo', 'serrote'],
      correct: 'Os dois são ferramentas.',
      distractors: [
        'Com o martelo se bate, com o serrote se corta.',
        'Os dois ficam guardados na garagem.',
        'O serrote tem dentes.',
      ],
    },
  ],
  items: [
    {
      id: 'sim-ptbr-01',
      words: ['ônibus', 'trem'],
      correct: 'Os dois são veículos que transportam pessoas.',
      distractors: [
        'O ônibus é mais curto que o trem.',
        'Os dois têm janelas.',
        'O trem anda sobre trilhos.',
      ],
    },
    {
      id: 'sim-ptbr-02',
      words: ['manga', 'banana'],
      correct: 'As duas são frutas.',
      distractors: [
        'A manga é mais pesada que a banana.',
        'As duas têm casca.',
        'A manga tem caroço.',
      ],
    },
    {
      id: 'sim-ptbr-03',
      words: ['colher', 'garfo'],
      correct: 'Os dois servem para comer.',
      distractors: [
        'Com a colher dá para tomar sopa, com o garfo não.',
        'Os dois são brilhantes.',
        'O garfo tem dentes.',
      ],
    },
    {
      id: 'sim-ptbr-04',
      words: ['papagaio', 'beija-flor'],
      correct: 'Os dois são aves.',
      distractors: [
        'O papagaio é muito maior que o beija-flor.',
        'Os dois podem pousar num galho.',
        'O papagaio consegue imitar a voz das pessoas.',
      ],
    },
    {
      id: 'sim-ptbr-05',
      words: ['cama', 'sofá'],
      correct: 'Os dois são móveis.',
      distractors: [
        'A cama fica no quarto, o sofá fica na sala.',
        'Os dois são macios.',
        'Na cama a gente dorme à noite.',
      ],
    },
    {
      id: 'sim-ptbr-06',
      words: ['tambor', 'flauta'],
      correct: 'Os dois são instrumentos musicais.',
      distractors: [
        'No tambor se bate, na flauta se sopra.',
        'Os dois fazem barulho.',
        'A flauta tem furinhos.',
      ],
    },
    {
      id: 'sim-ptbr-07',
      words: ['sal', 'pimenta'],
      correct: 'Os dois servem para temperar a comida.',
      distractors: [
        'O sal é branco e a pimenta é escura.',
        'Os dois vêm em potinhos.',
        'O sal pode vir do mar.',
      ],
    },
    {
      id: 'sim-ptbr-08',
      words: ['rio', 'lago'],
      correct: 'Os dois são corpos d’água.',
      distractors: [
        'O rio corre, mas o lago fica parado.',
        'Os dois aparecem no mapa.',
        'O rio deságua no mar.',
      ],
    },
    {
      id: 'sim-ptbr-09',
      words: ['cobre', 'ferro'],
      correct: 'Os dois são metais.',
      distractors: [
        'O cobre é avermelhado e o ferro é cinza.',
        'Os dois são pesados.',
        'O ferro pode enferrujar.',
      ],
    },
    {
      id: 'sim-ptbr-10',
      words: ['coração', 'pulmões'],
      correct: 'Os dois são órgãos do corpo.',
      distractors: [
        'Temos um coração, mas dois pulmões.',
        'Os dois ficam no peito.',
        'O coração bombeia o sangue.',
      ],
    },
    {
      id: 'sim-ptbr-11',
      words: ['termômetro', 'régua'],
      correct: 'Os dois servem para medir coisas.',
      distractors: [
        'A régua é plana, mas o termômetro não.',
        'Os dois têm números escritos.',
        'O termômetro mostra a temperatura.',
      ],
    },
    {
      id: 'sim-ptbr-12',
      words: ['carta', 'telefonema'],
      correct: 'Os dois são formas de mandar uma mensagem para alguém.',
      distractors: [
        'O telefonema é mais rápido que a carta.',
        'Os dois podem trazer boas notícias.',
        'A carta precisa de selo.',
      ],
    },
    {
      id: 'sim-ptbr-13',
      words: ['sol', 'fogueira'],
      correct: 'Os dois soltam calor e luz.',
      distractors: [
        'A fogueira pode ser apagada, o sol não.',
        'Os dois parecem amarelos.',
        'O sol fica no céu.',
      ],
    },
    {
      id: 'sim-ptbr-14',
      words: ['relógio', 'calendário'],
      correct: 'Os dois ajudam a acompanhar a passagem do tempo.',
      distractors: [
        'O relógio mostra as horas, o calendário mostra os dias.',
        'Os dois podem ficar pendurados na parede.',
        'O relógio tem ponteiros.',
      ],
    },
    {
      id: 'sim-ptbr-15',
      words: ['ponte', 'túnel'],
      correct: 'Os dois permitem passar por um obstáculo para chegar a outro lugar.',
      distractors: [
        'A ponte passa por cima e o túnel passa por baixo.',
        'Os dois são feitos de concreto.',
        'O túnel é escuro por dentro.',
      ],
    },
    {
      id: 'sim-ptbr-16',
      words: ['professor', 'livro'],
      correct: 'Os dois são fontes de conhecimento.',
      distractors: [
        'O professor fala, o livro não.',
        'Os dois são encontrados na escola.',
        'O livro tem páginas.',
      ],
    },
    {
      id: 'sim-ptbr-17',
      words: ['vacina', 'capacete'],
      correct: 'Os dois protegem a gente de algum mal.',
      distractors: [
        'A vacina entra no corpo, o capacete se usa por fora.',
        'Os dois podem ser um pouco incômodos.',
        'O capacete se usa na cabeça.',
      ],
    },
    {
      id: 'sim-ptbr-18',
      words: ['semente', 'ovo'],
      correct: 'Os dois são o começo de uma nova vida.',
      distractors: [
        'A semente é plantada, o ovo é botado.',
        'Os dois podem ser pequenos e redondos.',
        'O ovo tem casca.',
      ],
    },
    {
      id: 'sim-ptbr-19',
      words: ['raiz', 'alicerce'],
      correct: 'Os dois sustentam algo e o mantêm firme por baixo.',
      distractors: [
        'A raiz cresce, o alicerce é construído.',
        'Os dois ficam escondidos debaixo da terra.',
        'O alicerce é feito de pedra.',
      ],
    },
    {
      id: 'sim-ptbr-20',
      words: ['lembrança', 'fotografia'],
      correct: 'As duas guardam algo do passado.',
      distractors: [
        'Dá para segurar uma fotografia, mas não uma lembrança.',
        'As duas podem se apagar com o tempo.',
        'A fotografia é tirada com uma câmera.',
      ],
    },
    {
      id: 'sim-ptbr-21',
      words: ['promessa', 'contrato'],
      correct: 'Os dois são compromissos de fazer algo.',
      distractors: [
        'A promessa é falada, o contrato é escrito.',
        'Os dois podem envolver dinheiro.',
        'O contrato precisa ser assinado.',
      ],
    },
    {
      id: 'sim-ptbr-22',
      words: ['eco', 'reflexo'],
      correct: 'Os dois são algo que uma superfície devolve.',
      distractors: [
        'O eco a gente ouve, o reflexo a gente vê.',
        'Os dois podem surpreender.',
        'O eco se ouve muito nas montanhas.',
      ],
    },
    {
      id: 'sim-ptbr-23',
      words: ['coragem', 'paciência'],
      correct: 'As duas são boas qualidades do caráter de uma pessoa.',
      distractors: [
        'Coragem é agir, paciência é esperar.',
        'As duas são difíceis de ver por fora.',
        'A coragem ajuda quando há perigo.',
      ],
    },
    {
      id: 'sim-ptbr-24',
      words: ['liberdade', 'justiça'],
      correct: 'As duas são valores que uma sociedade justa procura proteger.',
      distractors: [
        'Liberdade tem a ver com escolha, justiça tem a ver com equidade.',
        'As duas são palavras usadas em discursos.',
        'A justiça é decidida no tribunal.',
      ],
    },
  ],
}
