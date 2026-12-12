export const beerFactsReviewedOn = '2026-12-12';

export const beerFactSources = {
  'brewing-guide-2019': {
    title: 'A Hands-On Guide to Brewing and Analyzing Beer in the Laboratory',
    authors: 'Thesseling et al.',
    year: 2019,
    doi: '10.1002/cpmc.91',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9286407/',
  },
  'brewing-microbiology-2013': {
    title: 'The Microbiology of Malting and Brewing',
    authors: 'Bokulich and Bamforth',
    year: 2013,
    doi: '10.1128/MMBR.00060-12',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3668669/',
  },
  'lager-ancestry-2011': {
    title: 'Microbe domestication and the identification of the wild genetic stock of lager-brewing yeast',
    authors: 'Libkind et al.',
    year: 2011,
    doi: '10.1073/pnas.1105430108',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3167505/',
  },
  'foam-physics-2025': {
    title: 'The hidden subtlety of beer foam stability: A blueprint for advanced foam formulations',
    authors: 'Chatzigiannakis et al.',
    year: 2025,
    doi: '10.1063/5.0274943',
    url: 'https://research.tue.nl/p/en/research-outputs/the-hidden-subtlety-of-beer-foam-stability-a-blueprint-for-advanc',
  },
};

export const additionalBeerFacts = [
  {
    text: 'Lager yeast is a hybrid of Saccharomyces cerevisiae and Saccharomyces eubayanus.',
    sourceIds: ['lager-ancestry-2011'],
  },
  {
    text: 'In 2011, researchers identified a wild lager-yeast relative in Patagonian beech forests.',
    sourceIds: ['lager-ancestry-2011'],
  },
  {
    text: 'Comparing yeast genomes helped scientists trace the ancestry of lager yeast.',
    sourceIds: ['lager-ancestry-2011'],
  },
  {
    text: 'Lager yeast inherits cold tolerance from its Saccharomyces eubayanus parent.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'Isoamyl acetate produced by yeast can give beer a banana-like aroma.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'Ethyl hexanoate produced by yeast can give beer a pineapple-like aroma.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'A brewing whirlpool helps remove clumped proteins and insoluble hop material from wort.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'Beta-amylase releases maltose from starch molecules during mashing.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'Yeast can reduce buttery diacetyl notes while beer matures at low temperatures.',
    sourceIds: ['brewing-guide-2019'],
  },
  {
    text: 'Scientists study beer foam using instruments that measure thin liquid films.',
    sourceIds: ['foam-physics-2025'],
  },
  {
    text: 'Flows driven by surface-tension differences can help stabilize beer foam.',
    sourceIds: ['foam-physics-2025'],
  },
  {
    text: 'A 2025 study found different foam-stabilizing mechanisms in lagers and Belgian ales.',
    sourceIds: ['foam-physics-2025'],
  },
];

export const beerFactReferences = {
  'Hops contribute bitterness and aroma to beer.': ['brewing-guide-2019'],
  'Yeast turns sugars into alcohol and carbon dioxide during fermentation.': ['brewing-guide-2019'],
  'Malted barley provides many of the sugars used to brew beer.': ['brewing-guide-2019'],
  'Ales and lagers use different types of brewing yeast.': ['brewing-guide-2019'],
  'Barley is a cereal grain commonly used in brewing.': ['brewing-guide-2019'],
  'Malting allows grain to germinate before it is dried.': ['brewing-guide-2019'],
  'Kilning dries malted grain and stops germination.': ['brewing-guide-2019'],
  'Different kilning temperatures help create different malt colors.': ['brewing-guide-2019'],
  'Mashing mixes crushed malt with warm water.': ['brewing-guide-2019'],
  'Mash enzymes break grain starch into smaller sugars.': ['brewing-guide-2019'],
  'Lautering separates wort from the grain.': ['brewing-guide-2019'],
  'Boiling helps extract bitterness from hops.': ['brewing-guide-2019'],
  'Boiling wort also helps sanitize it.': ['brewing-guide-2019'],
  'Wort is cooled before brewing yeast is added.': ['brewing-guide-2019'],
  'Ale yeast is commonly classified as Saccharomyces cerevisiae.': ['brewing-microbiology-2013'],
  'Lager yeast is commonly classified as Saccharomyces pastorianus.': ['brewing-microbiology-2013'],
  'Fermentation esters can create fruity aromas.': ['brewing-guide-2019'],
  'Different yeast strains can create very different flavors.': ['brewing-guide-2019'],
  'Hop alpha acids are important sources of bitterness.': ['brewing-guide-2019'],
  'Boiling changes hop alpha acids into more soluble bitter compounds.': ['brewing-guide-2019'],
  'Late hop additions often emphasize aroma.': ['brewing-guide-2019'],
  ...Object.fromEntries(additionalBeerFacts.map(({ text, sourceIds }) => [text, sourceIds])),
};
