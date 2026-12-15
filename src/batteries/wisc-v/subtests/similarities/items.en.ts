import type { SimilaritiesBank } from './generator'

/**
 * English similarities items, written for this project (not translated from
 * German and not taken from any published test). Distractor order:
 * difference, superficial feature, property of only one word.
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: SimilaritiesBank = {
  practice: [
    {
      id: 'sim-en-p1',
      words: ['carrot', 'potato'],
      correct: 'Both are vegetables.',
      distractors: ['A carrot is longer than a potato.', 'Both can be put in a bag.', 'A carrot is orange.'],
    },
    {
      id: 'sim-en-p2',
      words: ['hammer', 'saw'],
      correct: 'Both are tools.',
      distractors: ['You hit with a hammer but cut with a saw.', 'Both can be kept in a garage.', 'A saw has teeth.'],
    },
  ],
  items: [
    {
      id: 'sim-en-01',
      words: ['bus', 'train'],
      correct: 'Both are vehicles that carry people.',
      distractors: ['A bus is shorter than a train.', 'Both have windows.', 'A train runs on rails.'],
    },
    {
      id: 'sim-en-02',
      words: ['strawberry', 'cherry'],
      correct: 'Both are fruits.',
      distractors: ['A strawberry is bigger than a cherry.', 'Both are red.', 'A cherry has a stone inside.'],
    },
    {
      id: 'sim-en-03',
      words: ['spoon', 'fork'],
      correct: 'Both are things you eat with.',
      distractors: ['A spoon can hold soup but a fork cannot.', 'Both are shiny.', 'A fork has prongs.'],
    },
    {
      id: 'sim-en-04',
      words: ['eagle', 'sparrow'],
      correct: 'Both are birds.',
      distractors: ['An eagle is much bigger than a sparrow.', 'Both can sit on a branch.', 'An eagle hunts other animals.'],
    },
    {
      id: 'sim-en-05',
      words: ['bed', 'sofa'],
      correct: 'Both are pieces of furniture.',
      distractors: ['A bed is in the bedroom, a sofa in the living room.', 'Both are soft.', 'You sleep in a bed at night.'],
    },
    {
      id: 'sim-en-06',
      words: ['drum', 'trumpet'],
      correct: 'Both are musical instruments.',
      distractors: ['You hit a drum but blow a trumpet.', 'Both are loud.', 'A trumpet is made of brass.'],
    },
    {
      id: 'sim-en-07',
      words: ['salt', 'pepper'],
      correct: 'Both are used to season food.',
      distractors: ['Salt is white and pepper is black.', 'Both come in small shakers.', 'Salt can come from the sea.'],
    },
    {
      id: 'sim-en-08',
      words: ['river', 'lake'],
      correct: 'Both are bodies of water.',
      distractors: ['A river moves but a lake stays in one place.', 'Both can be found on a map.', 'A river flows into the sea.'],
    },
    {
      id: 'sim-en-09',
      words: ['copper', 'iron'],
      correct: 'Both are metals.',
      distractors: ['Copper is reddish and iron is grey.', 'Both are heavy.', 'Iron can rust.'],
    },
    {
      id: 'sim-en-10',
      words: ['heart', 'lungs'],
      correct: 'Both are organs of the body.',
      distractors: ['You have one heart but two lungs.', 'Both are in the chest.', 'The heart pumps blood.'],
    },
    {
      id: 'sim-en-11',
      words: ['thermometer', 'ruler'],
      correct: 'Both are used to measure things.',
      distractors: [
        'A ruler is flat but a thermometer is not.',
        'Both have numbers printed on them.',
        'A thermometer shows the temperature.',
      ],
    },
    {
      id: 'sim-en-12',
      words: ['letter', 'phone call'],
      correct: 'Both are ways to send a message to someone.',
      distractors: ['A phone call is faster than a letter.', 'Both can bring good news.', 'A letter needs a stamp.'],
    },
    {
      id: 'sim-en-13',
      words: ['sun', 'fire'],
      correct: 'Both give off heat and light.',
      distractors: ['A fire can be put out, but the sun cannot.', 'Both look yellow.', 'The sun is in the sky.'],
    },
    {
      id: 'sim-en-14',
      words: ['clock', 'calendar'],
      correct: 'Both help us keep track of time.',
      distractors: ['A clock shows hours, a calendar shows days.', 'Both can hang on a wall.', 'A clock has hands.'],
    },
    {
      id: 'sim-en-15',
      words: ['bridge', 'tunnel'],
      correct: 'Both let you get past an obstacle to another place.',
      distractors: ['A bridge goes over and a tunnel goes under.', 'Both are made of concrete.', 'A tunnel is dark inside.'],
    },
    {
      id: 'sim-en-16',
      words: ['teacher', 'book'],
      correct: 'Both are sources of knowledge.',
      distractors: ['A teacher can talk but a book cannot.', 'Both can be found in a school.', 'A book has pages.'],
    },
    {
      id: 'sim-en-17',
      words: ['vaccine', 'helmet'],
      correct: 'Both protect you from harm.',
      distractors: [
        'A vaccine goes into the body, a helmet is worn outside.',
        'Both can be a little uncomfortable.',
        'A helmet is worn on the head.',
      ],
    },
    {
      id: 'sim-en-18',
      words: ['seed', 'egg'],
      correct: 'Both are the beginning of a new life.',
      distractors: ['A seed is planted, an egg is laid.', 'Both can be small and round.', 'An egg has a shell.'],
    },
    {
      id: 'sim-en-19',
      words: ['root', 'foundation'],
      correct: 'Both hold something up and keep it steady from below.',
      distractors: [
        'A root grows, but a foundation is built.',
        'Both are hidden under the ground.',
        'A foundation is made of stone.',
      ],
    },
    {
      id: 'sim-en-20',
      words: ['memory', 'photograph'],
      correct: 'Both keep something from the past.',
      distractors: [
        'You can hold a photograph but not a memory.',
        'Both can fade over time.',
        'A photograph is taken with a camera.',
      ],
    },
    {
      id: 'sim-en-21',
      words: ['promise', 'contract'],
      correct: 'Both are commitments to do something.',
      distractors: [
        'A promise is spoken, a contract is written.',
        'Both can be about money.',
        'A contract has to be signed.',
      ],
    },
    {
      id: 'sim-en-22',
      words: ['echo', 'reflection'],
      correct: 'Both are something sent back from a surface.',
      distractors: [
        'You hear an echo but see a reflection.',
        'Both can surprise you.',
        'An echo is often heard in the mountains.',
      ],
    },
    {
      id: 'sim-en-23',
      words: ['courage', 'patience'],
      correct: 'Both are good qualities of a person’s character.',
      distractors: [
        'Courage means acting, patience means waiting.',
        'Both are hard to see from the outside.',
        'Courage helps when you are in danger.',
      ],
    },
    {
      id: 'sim-en-24',
      words: ['freedom', 'justice'],
      correct: 'Both are values that a fair society tries to protect.',
      distractors: [
        'Freedom is about choice, justice is about fairness.',
        'Both are words used in speeches.',
        'Justice is decided in a court.',
      ],
    },
  ],
}
