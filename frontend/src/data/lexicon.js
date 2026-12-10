// Vocabulary for reading Nietzsche and Dostoevsky.
// Example sentences are original illustrations, not quotations.

export const LEXICON_CATEGORIES = [
  { id: 'existence', label: 'Existence & being' },
  { id: 'morality', label: 'Morality & value' },
  { id: 'psyche', label: 'Mind & psyche' },
  { id: 'faith', label: 'Faith & the sacred' },
  { id: 'power', label: 'Power & will' },
  { id: 'suffering', label: 'Suffering & redemption' },
  { id: 'character', label: 'Society & character' },
  { id: 'style', label: 'Rhetoric & style' },
]

const entries = {
  existence: [
    ['Ineluctable', 'Adjective', 'Impossible to avoid or escape.', ['ineluctably'], 'He regarded suffering as an ineluctable condition of existence.'],
    ['Ephemeral', 'Adjective', 'Lasting for a very short time.', ['ephemerality', 'ephemerally'], 'Every certainty of his youth proved as ephemeral as the frost on the window.'],
    ['Immanent', 'Adjective', 'Existing or operating within the world itself, rather than beyond it.', ['immanence'], 'For him, meaning was immanent in life, not granted from some realm above it.'],
    ['Transcendent', 'Adjective', 'Beyond the limits of ordinary experience or the material world.', ['transcend', 'transcendence'], 'She longed for something transcendent and found only the grey courtyard.'],
    ['Contingent', 'Adjective', 'Dependent on circumstances or chance; not necessary.', ['contingency', 'contingently'], 'His whole fortune was contingent on a single turn of the roulette wheel.'],
    ['Nihilism', 'Noun', 'The belief that life has no inherent meaning and that moral values are baseless.', ['nihilist', 'nihilistic'], 'The young student wore his nihilism like a new coat, proud and slightly too large.'],
    ['Ontological', 'Adjective', 'Relating to the nature of being or existence.', ['ontology', 'ontologically'], 'His doubt was not merely moral but ontological: he questioned whether he truly existed.'],
    ['Teleology', 'Noun', 'The explanation of things in terms of the purpose or end they serve.', ['teleological'], 'He rejected any teleology that promised history was marching toward a happy end.'],
    ['Flux', 'Noun', 'Continuous change or movement.', ['fluctuate', 'fluctuation'], 'All things were in flux; only his resentment seemed permanent.'],
    ['Eternal recurrence', 'Noun phrase', 'The idea that every moment of life will repeat itself infinitely, exactly as it was.', ['eternal return'], 'Could he bear the eternal recurrence of this one shameful evening?'],
    ['Becoming', 'Noun', 'The process of change and development, as opposed to fixed, unchanging being.', ['become'], 'He trusted becoming over being, the river over the statue.'],
    ['Absurd', 'Adjective / Noun', 'Wildly unreasonable; in philosophy, the clash between the human search for meaning and a silent universe.', ['absurdity', 'absurdly'], 'He laughed aloud at the absurd sincerity of his own despair.'],
  ],
  morality: [
    ['Ressentiment', 'Noun', 'A festering hostility toward those perceived as superior, often disguised as moral judgment.', ['resentment', 'resentful'], 'What he called justice was only ressentiment in a clean collar.'],
    ['Transvaluation', 'Noun', 'A radical re-evaluation and reversal of accepted values.', ['transvalue', 'revaluation'], 'He dreamed of a transvaluation in which pride would again be a virtue.'],
    ['Asceticism', 'Noun', 'Severe self-discipline and avoidance of pleasure, often for religious reasons.', ['ascetic', 'ascetically'], 'His asceticism was less a love of God than a quiet hatred of the body.'],
    ['Genealogy', 'Noun', 'A tracing of the historical origins of a concept, value or lineage.', ['genealogical', 'genealogist'], 'A genealogy of his kindness revealed it had been born of fear.'],
    ['Probity', 'Noun', 'Strict honesty and moral integrity.', ['—'], 'Even his enemies did not question the probity of the old magistrate.'],
    ['Turpitude', 'Noun', 'Depraved or wicked behaviour or character.', ['moral turpitude'], 'The newspapers relished every detail of the merchant’s turpitude.'],
    ['Culpable', 'Adjective', 'Deserving blame.', ['culpability', 'culpably'], 'Was he culpable for a crime he had only imagined committing?'],
    ['Expiate', 'Verb', 'To make amends for guilt or wrongdoing.', ['expiation', 'expiatory'], 'She believed that only suffering could expiate what he had done.'],
    ['Venal', 'Adjective', 'Willing to be bribed; corruptible.', ['venality', 'venally'], 'The venal clerk lost every document that was not accompanied by a coin.'],
    ['Sanctimonious', 'Adjective', 'Making a show of being morally superior to others.', ['sanctimony', 'sanctimoniously'], 'His sanctimonious sermon was delivered between two glasses of brandy.'],
    ['Pharisaical', 'Adjective', 'Hypocritically self-righteous; observing the letter of morality but not its spirit.', ['pharisee', 'pharisaism'], 'She found the pharisaical charity of the committee harder to bear than poverty.'],
    ['Scruple', 'Noun / Verb', 'A feeling of doubt or hesitation about whether an action is morally right.', ['scrupulous', 'scrupulously'], 'He had no scruple about lying, only about being caught.'],
  ],
  psyche: [
    ['Solipsism', 'Noun', 'The view that only one’s own mind is sure to exist; extreme self-absorption.', ['solipsist', 'solipsistic'], 'Locked in his garret, he sank into a solipsism where others were only shadows.'],
    ['Monomania', 'Noun', 'An obsessive preoccupation with a single idea or thing.', ['monomaniac', 'monomaniacal'], 'His theory of extraordinary men had hardened into monomania.'],
    ['Delirium', 'Noun', 'A disturbed state of mind marked by confusion, restlessness and hallucination.', ['delirious', 'deliriously'], 'For three days he lay in a fever, speaking to visitors only his delirium could see.'],
    ['Ennui', 'Noun', 'A listless weariness arising from boredom or a lack of meaning.', ['—'], 'Ennui, not passion, drove him to his most reckless wagers.'],
    ['Lassitude', 'Noun', 'Physical or mental weariness; lack of energy.', ['—'], 'A heavy lassitude settled on him whenever he tried to act on his resolutions.'],
    ['Morbid', 'Adjective', 'Marked by an unhealthy interest in disturbing subjects, especially death.', ['morbidity', 'morbidly'], 'He took a morbid pleasure in rehearsing his own funeral.'],
    ['Paroxysm', 'Noun', 'A sudden, violent outburst of emotion or activity.', ['paroxysmal'], 'In a paroxysm of shame, she flung the money into the stove.'],
    ['Capricious', 'Adjective', 'Given to sudden, unaccountable changes of mood or behaviour.', ['caprice', 'capriciously'], 'Her capricious affection kept him in a constant state of hope and humiliation.'],
    ['Pathological', 'Adjective', 'Compulsive or extreme to an unhealthy degree; relating to disease.', ['pathology', 'pathologically'], 'His pride had become pathological, unable to accept even kindness.'],
    ['Ambivalence', 'Noun', 'The state of having simultaneous, contradictory feelings toward someone or something.', ['ambivalent', 'ambivalently'], 'He loved and despised his father with a perfect ambivalence.'],
    ['Atavism', 'Noun', 'A reappearance of an ancestral or primitive trait.', ['atavistic'], 'Beneath his refinement stirred an atavism older than any city.'],
    ['Sublimation', 'Noun', 'The redirection of instinctual energy into higher or socially valued activity.', ['sublimate'], 'His cruelty, through sublimation, became a ruthless precision of thought.'],
  ],
  faith: [
    ['Theodicy', 'Noun', 'An argument defending the goodness of God in the face of evil and suffering.', ['theodicean'], 'No theodicy, he insisted, could justify the tears of a single child.'],
    ['Apostasy', 'Noun', 'The abandonment of a religious faith or a principle.', ['apostate', 'apostatize'], 'His apostasy was announced not in church but in a tavern.'],
    ['Blasphemy', 'Noun', 'Irreverent or contemptuous speech about God or sacred things.', ['blaspheme', 'blasphemous'], 'The old monk listened to the blasphemy without anger, only sorrow.'],
    ['Iconoclast', 'Noun', 'A person who attacks cherished beliefs or institutions.', ['iconoclasm', 'iconoclastic'], 'He wrote like an iconoclast who still kneels when no one is watching.'],
    ['Sacrilege', 'Noun', 'The violation or misuse of something regarded as sacred.', ['sacrilegious'], 'To laugh at the funeral seemed to her a sacrilege.'],
    ['Piety', 'Noun', 'Devout religious reverence.', ['pious', 'piously'], 'Her piety was simple, wordless and impossible to argue with.'],
    ['Hagiography', 'Noun', 'A biography of a saint; any idealizing account of a person’s life.', ['hagiographic', 'hagiographer'], 'The town’s memory of the elder soon swelled into hagiography.'],
    ['Eschatology', 'Noun', 'The part of theology concerned with death, judgment and the final destiny of humanity.', ['eschatological'], 'Their talk drifted from cards to eschatology as the candles burned low.'],
    ['Anathema', 'Noun', 'Something intensely disliked; a formal ecclesiastical curse.', ['anathematize'], 'Compromise was anathema to the young revolutionary.'],
    ['Beatific', 'Adjective', 'Blissfully happy; radiating a holy joy.', ['beatitude', 'beatifically'], 'He woke from the dream with a beatific smile he could not explain.'],
    ['Schism', 'Noun', 'A split or division, especially within a religious body.', ['schismatic'], 'An old schism in the family surfaced over the reading of the will.'],
    ['Contrition', 'Noun', 'Sincere remorse for wrongdoing.', ['contrite', 'contritely'], 'His contrition lasted precisely until the next insult.'],
  ],
  power: [
    ['Will to power', 'Noun phrase', 'Nietzsche’s term for the basic drive in all life to grow, overcome and expand its strength.', ['—'], 'Even his humility, he suspected, was a disguised will to power.'],
    ['Übermensch', 'Noun', 'Nietzsche’s ideal of a person who overcomes inherited values and creates their own.', ['overman', 'superman'], 'He imagined himself an Übermensch and was undone by a pawnbroker’s stare.'],
    ['Self-overcoming', 'Noun', 'The mastering of one’s own impulses and limits in order to become more than one was.', ['overcome'], 'Self-overcoming, she learned, began with the smallest daily refusals.'],
    ['Hegemony', 'Noun', 'Dominance or leadership of one group over others.', ['hegemonic'], 'The hegemony of the old families was ending, though they had not noticed.'],
    ['Sovereign', 'Adjective / Noun', 'Possessing supreme or independent power; a supreme ruler.', ['sovereignty'], 'He wished to be the sovereign author of his own values.'],
    ['Ascendancy', 'Noun', 'A position of dominant power or influence.', ['ascendant'], 'Her quiet ascendancy over the household went unchallenged.'],
    ['Abasement', 'Noun', 'The act of humiliating or degrading oneself or another.', ['abase'], 'There was a strange voluptuousness in his abasement before her.'],
    ['Servility', 'Noun', 'An excessive willingness to serve or please others.', ['servile', 'servilely'], 'His servility toward the general concealed a seething contempt.'],
    ['Subjugate', 'Verb', 'To bring under domination or control.', ['subjugation'], 'He sought to subjugate his passions as a general subdues a province.'],
    ['Potentate', 'Noun', 'A ruler with great power, especially an autocratic one.', ['—'], 'In his own kitchen, the clerk was a petty potentate.'],
    ['Hubris', 'Noun', 'Excessive pride or self-confidence that invites downfall.', ['hubristic'], 'His theory was magnificent; his hubris in testing it was fatal.'],
    ['Magnanimous', 'Adjective', 'Generous or forgiving, especially toward a rival or someone weaker.', ['magnanimity', 'magnanimously'], 'Only the strong, he claimed, can afford to be truly magnanimous.'],
  ],
  suffering: [
    ['Abjection', 'Noun', 'A state of extreme wretchedness or degradation.', ['abject', 'abjectly'], 'From the depths of his abjection he still found room for pride.'],
    ['Penury', 'Noun', 'Extreme poverty.', ['penurious'], 'The family lived in a penury that even the landlady pitied.'],
    ['Anguish', 'Noun', 'Severe mental or physical suffering.', ['anguished'], 'Her anguish was silent, which made it more terrible to witness.'],
    ['Abnegation', 'Noun', 'The renunciation or rejection of one’s own interests or desires.', ['abnegate', 'self-abnegation'], 'Her abnegation was so complete that it frightened him.'],
    ['Redemption', 'Noun', 'Deliverance from sin, error or suffering.', ['redeem', 'redemptive'], 'He did not believe in redemption until he saw her waiting at the prison gate.'],
    ['Atonement', 'Noun', 'Reparation for a wrong or injury.', ['atone'], 'He offered his years of exile as atonement.'],
    ['Penitent', 'Adjective / Noun', 'Feeling or expressing sorrow for sin; a person who repents.', ['penitence', 'penitently'], 'He approached the elder as a penitent, then argued with him for an hour.'],
    ['Martyrdom', 'Noun', 'Suffering or death endured for a belief or cause.', ['martyr'], 'He craved martyrdom chiefly because it would be witnessed.'],
    ['Desolation', 'Noun', 'A state of complete emptiness, loneliness or misery.', ['desolate'], 'The desolation of the steppe matched the one inside him.'],
    ['Stoic', 'Adjective / Noun', 'Enduring pain or hardship without complaint.', ['stoicism', 'stoically'], 'She bore the news with a stoic calm that unsettled everyone.'],
    ['Amor fati', 'Noun phrase', 'Love of one’s fate; embracing everything that happens, including loss and suffering.', ['—'], 'Amor fati, he wrote, meant wanting nothing to be different, not even this.'],
    ['Wretched', 'Adjective', 'In a very unhappy or unfortunate state; of poor quality.', ['wretchedness', 'wretch'], 'In that wretched room, the candle seemed the only living thing.'],
  ],
  character: [
    ['Philistine', 'Noun / Adjective', 'A person indifferent or hostile to culture and the arts.', ['philistinism'], 'He denounced the philistine who measured a book by its price.'],
    ['Obsequious', 'Adjective', 'Excessively eager to please or obey.', ['obsequiousness', 'obsequiously'], 'The obsequious steward bowed so low his wig slipped.'],
    ['Buffoon', 'Noun', 'A person who behaves in a ridiculous but amusing way.', ['buffoonery'], 'He played the buffoon at dinner to hide how deeply he was wounded.'],
    ['Dissolute', 'Adjective', 'Overindulging in sensual pleasures; lacking moral restraint.', ['dissoluteness', 'dissolutely'], 'The dissolute father squandered his sons’ inheritance on banquets.'],
    ['Profligate', 'Adjective / Noun', 'Recklessly extravagant or wasteful; a person who is so.', ['profligacy'], 'In one profligate night he lost the money meant for his sister.'],
    ['Misanthrope', 'Noun', 'A person who dislikes and distrusts humankind.', ['misanthropy', 'misanthropic'], 'The underground man was a misanthrope who could not bear to be ignored.'],
    ['Sycophant', 'Noun', 'A person who flatters the powerful for advantage.', ['sycophantic', 'sycophancy'], 'Every sycophant at court praised the prince’s dreadful verses.'],
    ['Parvenu', 'Noun', 'A person of humble origins who has gained wealth but not social acceptance.', ['—'], 'The old nobility sneered at the parvenu and borrowed his money.'],
    ['Dissemble', 'Verb', 'To conceal one’s true motives, feelings or beliefs.', ['dissembler', 'dissembling'], 'She dissembled so well that she half believed herself.'],
    ['Herd', 'Noun', 'In Nietzsche, the mass of people who conform to shared, unexamined values.', ['herd instinct', 'herd morality'], 'He feared the herd less than the herd within himself.'],
    ['Pusillanimous', 'Adjective', 'Lacking courage or resolution; timid.', ['pusillanimity'], 'His pusillanimous apology only deepened the offense.'],
    ['Irascible', 'Adjective', 'Easily made angry.', ['irascibility', 'irascibly'], 'The irascible old captain quarrelled with every neighbour on the street.'],
  ],
  style: [
    ['Aphorism', 'Noun', 'A concise, pointed statement of a general truth.', ['aphoristic', 'aphorist'], 'Each aphorism struck like a hammer testing a hollow idol.'],
    ['Polemic', 'Noun', 'A strong verbal or written attack on a person, idea or doctrine.', ['polemical', 'polemicist'], 'His last book was less an argument than a polemic.'],
    ['Sardonic', 'Adjective', 'Grimly mocking or cynical.', ['sardonically'], 'He greeted their idealism with a sardonic smile.'],
    ['Invective', 'Noun', 'Insulting, abusive or highly critical language.', ['inveigh'], 'A torrent of invective poured from the drunkard at the window.'],
    ['Hyperbole', 'Noun', 'Deliberate and obvious exaggeration.', ['hyperbolic', 'hyperbolically'], 'He spoke of his debts in hyperbole and of his sins in understatement.'],
    ['Pathos', 'Noun', 'A quality that evokes pity or sadness.', ['pathetic'], 'The pathos of the scene lay in the child’s polite thank-you.'],
    ['Didactic', 'Adjective', 'Intended to teach, especially in a moralizing way.', ['didacticism', 'didactically'], 'The novel resists any didactic lesson, letting its characters argue freely.'],
    ['Digression', 'Noun', 'A temporary departure from the main subject.', ['digress', 'digressive'], 'The narrator’s digression on dogs lasted three pages and was the best part.'],
    ['Polyphony', 'Noun', 'In literature, a multiplicity of independent voices and viewpoints, none fully overruling the others.', ['polyphonic'], 'The polyphony of the novel lets the atheist argue as powerfully as the saint.'],
    ['Epigram', 'Noun', 'A brief, witty and often paradoxical saying.', ['epigrammatic'], 'He could not resist an epigram, even at his own expense.'],
    ['Apologia', 'Noun', 'A formal written defense of one’s opinions or conduct.', ['apologist'], 'His notebook was an apologia addressed to readers he claimed to despise.'],
    ['Vituperation', 'Noun', 'Bitter and abusive language.', ['vituperative'], 'Her letter began with courtesy and ended in vituperation.'],
  ],
}

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const LEXICON_WORDS = LEXICON_CATEGORIES.flatMap(({ id }) =>
  entries[id].map(([word, partOfSpeech, definition, forms, example]) => ({
    id: slugify(word),
    word,
    partOfSpeech,
    definition,
    forms: forms.filter((form) => form !== '—'),
    example,
    category: id,
  }))
)
