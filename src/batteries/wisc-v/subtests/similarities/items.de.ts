import type { SimilaritiesBank } from './generator'

/**
 * German similarities items, written natively for this project (not a
 * translation of the English items, not taken from any published test).
 * Distractor order: difference, superficial feature, property of only one word.
 * Needs a native-speaker review before serious use (see the OpenSpec design).
 */
export const bank: SimilaritiesBank = {
  practice: [
    {
      id: 'sim-de-p1',
      words: ['Möhre', 'Kartoffel'],
      correct: 'Beides ist Gemüse.',
      distractors: ['Eine Möhre ist länger als eine Kartoffel.', 'Beide kann man in einen Korb legen.', 'Eine Möhre ist orange.'],
    },
    {
      id: 'sim-de-p2',
      words: ['Hammer', 'Säge'],
      correct: 'Beides sind Werkzeuge.',
      distractors: ['Mit dem Hammer schlägt man, mit der Säge schneidet man.', 'Beide liegen oft im Keller.', 'Eine Säge hat Zähne.'],
    },
  ],
  items: [
    {
      id: 'sim-de-01',
      words: ['Straßenbahn', 'Auto'],
      correct: 'Beides sind Fahrzeuge.',
      distractors: ['Ein Auto ist kleiner als eine Straßenbahn.', 'Beide haben Lichter vorne.', 'Eine Straßenbahn fährt auf Schienen.'],
    },
    {
      id: 'sim-de-02',
      words: ['Birne', 'Pflaume'],
      correct: 'Beides ist Obst.',
      distractors: ['Eine Birne ist größer als eine Pflaume.', 'Beide schmecken süß.', 'Eine Pflaume ist lila.'],
    },
    {
      id: 'sim-de-03',
      words: ['Messer', 'Gabel'],
      correct: 'Beides ist Besteck zum Essen.',
      distractors: ['Mit dem Messer schneidet man, mit der Gabel pikst man.', 'Beide glänzen.', 'Ein Messer ist scharf.'],
    },
    {
      id: 'sim-de-04',
      words: ['Amsel', 'Specht'],
      correct: 'Beides sind Vögel.',
      distractors: ['Eine Amsel ist schwarz, ein Specht ist bunt.', 'Beide sitzen gern auf Bäumen.', 'Ein Specht klopft Löcher in Bäume.'],
    },
    {
      id: 'sim-de-05',
      words: ['Schrank', 'Regal'],
      correct: 'Beides sind Möbel.',
      distractors: ['Ein Schrank hat Türen, ein Regal ist offen.', 'Beide sind aus Holz.', 'In einen Schrank hängt man Kleider.'],
    },
    {
      id: 'sim-de-06',
      words: ['Geige', 'Flöte'],
      correct: 'Beides sind Musikinstrumente.',
      distractors: ['Eine Geige hat Saiten, eine Flöte hat Löcher.', 'Beide passen in einen Koffer.', 'Eine Geige spielt man mit einem Bogen.'],
    },
    {
      id: 'sim-de-07',
      words: ['Zimt', 'Pfeffer'],
      correct: 'Beides sind Gewürze.',
      distractors: ['Zimt ist süßlich, Pfeffer ist scharf.', 'Beide sind braun oder dunkel.', 'Zimt kommt in den Milchreis.'],
    },
    {
      id: 'sim-de-08',
      words: ['Bach', 'Teich'],
      correct: 'Beides sind Gewässer.',
      distractors: ['Ein Bach fließt, ein Teich steht still.', 'Beide sind im Winter kalt.', 'In einem Teich leben Frösche.'],
    },
    {
      id: 'sim-de-09',
      words: ['Silber', 'Eisen'],
      correct: 'Beides sind Metalle.',
      distractors: ['Silber ist wertvoller als Eisen.', 'Beide sind grau.', 'Aus Silber macht man Schmuck.'],
    },
    {
      id: 'sim-de-10',
      words: ['Magen', 'Leber'],
      correct: 'Beides sind Organe des Körpers.',
      distractors: ['Der Magen ist hohl, die Leber nicht.', 'Beide liegen im Bauch.', 'Der Magen verdaut das Essen.'],
    },
    {
      id: 'sim-de-11',
      words: ['Waage', 'Maßband'],
      correct: 'Mit beiden misst man etwas.',
      distractors: ['Eine Waage misst Gewicht, ein Maßband Länge.', 'Auf beiden stehen Zahlen.', 'Ein Maßband kann man aufrollen.'],
    },
    {
      id: 'sim-de-12',
      words: ['Postkarte', 'E-Mail'],
      correct: 'Mit beiden schickt man jemandem eine Nachricht.',
      distractors: ['Eine E-Mail kommt schneller an als eine Postkarte.', 'Beide kann man aus dem Urlaub schicken.', 'Eine Postkarte hat ein Bild.'],
    },
    {
      id: 'sim-de-13',
      words: ['Kerze', 'Glühbirne'],
      correct: 'Beide spenden Licht.',
      distractors: ['Eine Kerze brennt, eine Glühbirne braucht Strom.', 'Beide werden warm.', 'Eine Kerze ist aus Wachs.'],
    },
    {
      id: 'sim-de-14',
      words: ['Sanduhr', 'Kalender'],
      correct: 'Mit beiden kann man Zeit einteilen.',
      distractors: ['Eine Sanduhr zeigt Minuten, ein Kalender Tage.', 'Beide stehen oft in der Küche.', 'In einer Sanduhr rieselt Sand.'],
    },
    {
      id: 'sim-de-15',
      words: ['Fähre', 'Brücke'],
      correct: 'Beide bringen einen über das Wasser ans andere Ufer.',
      distractors: ['Eine Fähre bewegt sich, eine Brücke steht fest.', 'Beide sind sehr groß.', 'Eine Fähre hat einen Motor.'],
    },
    {
      id: 'sim-de-16',
      words: ['Lexikon', 'Lehrerin'],
      correct: 'Von beiden kann man Wissen bekommen.',
      distractors: ['Eine Lehrerin kann antworten, ein Lexikon nicht.', 'Beide findet man in der Schule.', 'Ein Lexikon ist nach dem Alphabet geordnet.'],
    },
    {
      id: 'sim-de-17',
      words: ['Regenschirm', 'Sonnencreme'],
      correct: 'Beide schützen vor dem Wetter.',
      distractors: ['Einen Schirm hält man, Sonnencreme reibt man ein.', 'Beide nimmt man mit nach draußen.', 'Sonnencreme riecht gut.'],
    },
    {
      id: 'sim-de-18',
      words: ['Knospe', 'Raupe'],
      correct: 'Aus beiden wird später etwas anderes.',
      distractors: ['Eine Raupe kann kriechen, eine Knospe nicht.', 'Beide sind oft grün.', 'Eine Knospe wächst an einem Zweig.'],
    },
    {
      id: 'sim-de-19',
      words: ['Anker', 'Wurzel'],
      correct: 'Beide halten etwas an seinem Platz fest.',
      distractors: ['Einen Anker macht man, eine Wurzel wächst.', 'Beide sieht man meistens nicht.', 'Ein Anker ist aus Eisen.'],
    },
    {
      id: 'sim-de-20',
      words: ['Tagebuch', 'Denkmal'],
      correct: 'Beide erinnern an Vergangenes.',
      distractors: ['Ein Tagebuch ist geheim, ein Denkmal sieht jeder.', 'Beide können sehr alt sein.', 'Ein Denkmal steht auf einem Platz.'],
    },
    {
      id: 'sim-de-21',
      words: ['Versprechen', 'Vertrag'],
      correct: 'Beide verpflichten dazu, etwas zu tun.',
      distractors: ['Ein Vertrag wird unterschrieben, ein Versprechen nicht.', 'Beide fangen mit „Ver“ an.', 'Ein Vertrag hat oft viele Seiten.'],
    },
    {
      id: 'sim-de-22',
      words: ['Schatten', 'Spiegelbild'],
      correct: 'Beide sind ein Abbild von etwas anderem.',
      distractors: ['Ein Spiegelbild ist farbig, ein Schatten ist dunkel.', 'Beide verschwinden im Dunkeln.', 'Ein Schatten fällt auf den Boden.'],
    },
    {
      id: 'sim-de-23',
      words: ['Ehrlichkeit', 'Geduld'],
      correct: 'Beides sind gute Charaktereigenschaften.',
      distractors: ['Bei Ehrlichkeit geht es ums Reden, bei Geduld ums Warten.', 'Beide kann man nicht anfassen.', 'Geduld braucht man beim Angeln.'],
    },
    {
      id: 'sim-de-24',
      words: ['Frieden', 'Freiheit'],
      correct: 'Beides sind Werte, die eine Gesellschaft schützen will.',
      distractors: ['Frieden heißt ohne Krieg, Freiheit heißt selbst entscheiden.', 'Beide fangen mit „Fr“ an.', 'Für Freiheit wird oft demonstriert.'],
    },
  ],
}
