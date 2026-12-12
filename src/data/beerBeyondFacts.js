const sources = {
  consumption: { name: 'Kirin Holdings', year: 2024, url: 'https://www.kirinholdings.com/en/newsroom/release/2025/1222_01.html' },
  eu: { name: 'Eurostat', year: 2024, url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/edn-20250801-1' },
  exports: { name: 'World Bank WITS / UN Comtrade', year: 2023, url: 'https://wits.worldbank.org/trade/comtrade/en/country/ALL/year/2023/tradeflow/Exports/partner/WLD/product/110710' },
  imports: { name: 'World Bank WITS / UN Comtrade', year: 2023, url: 'https://wits.worldbank.org/trade/comtrade/en/country/ALL/year/2023/tradeflow/Imports/partner/WLD/product/110710' },
  cave: { name: 'Stanford University', year: 2018, url: 'https://news.stanford.edu/stories/2018/09/crafting-beer-lead-cereal-cultivation' },
  egypt: { name: 'Princeton University', year: 2021, url: 'https://research.princeton.edu/news/archaeological-team-co-led-princetons-vischak-identifies-worlds-oldest-industrial-scale-brewery' },
  bottle: { name: 'Guinness World Records', year: 1993, url: 'https://www.guinnessworldrecords.com/world-records/67235-largest-bottle-of-beer' },
  winter: { name: 'Folger Shakespeare Library', url: 'https://www.folger.edu/explore/shakespeares-works/the-winters-tale/read/4/3/' },
  henry: { name: 'Folger Shakespeare Library', url: 'https://www.folger.edu/explore/shakespeares-works/henry-v/read/3/2/' },
  twelfth: { name: 'Folger Shakespeare Library', url: 'https://www.folger.edu/explore/shakespeares-works/twelfth-night/read/2/3/' },
};

function entries(sourceKey, title, texts, icons = ['stats-chart-outline', 'globe-outline']) {
  return texts.map((text, index) => ({ id: `${sourceKey}-${index}`, title, text, icons, source: sources[sourceKey] }));
}

// WITS trade values are in thousands of US dollars; quantities are kilograms.
const maltExports = [
  ['France', 678458.33],
  ['Belgium', 514612.92, 733857000],
  ['Germany', 481778.42, 643442000],
  ['Australia', 440196.71, 689752000],
  ['Canada', 424033.52, 575267000],
  ['Argentina', 361281.15, 539803000],
  ['Uruguay', 336236.85, 470625000],
  ['China', 299419.84, 422949000],
  ['the Netherlands', 252589.66, 360420000],
  ['the United States', 251218.64, 318422000],
  ['Slovakia', 165299.48, 226379000],
  ['Czechia', 137502.69, 199142000],
  ['the United Kingdom', 121284.02, 115615000],
  ['Spain', 111584.29, 226341000],
  ['Sweden', 99026.29, 145214000],
  ['Denmark', 91423.08, 185576000],
  ['Poland', 67428.79, 94187300],
  ['Austria', 50278.65, 76817400],
  ['Lithuania', 47489.97, 63335300],
  ['Hungary', 27820.99, 39214800],
];

const maltImports = [
  ['Brazil', 928232.75, 1293350000],
  ['Mexico', 379734.40, 488156000],
  ['Japan', 370714.28, 461782000],
  ['the United States', 294103.55, 361238000],
  ['Vietnam', 247474.52, 291001000],
  ['Thailand', 197581.45, 266324000],
  ['Belgium', 180319.31, 330430000],
  ['Nigeria', 175170.22],
  ['the Netherlands', 162054.89, 266474000],
  ['Poland', 156127.68, 220259000],
  ['Germany', 131898.29, 195107000],
  ['Cambodia', 120757.78, 176497000],
  ['Italy', 106543.51],
  ['South Korea', 106097.30, 148171000],
  ['Cameroon', 90824.14, 118092000],
  ['Angola', 78406.04, 70316800],
  ['the Philippines', 74883.51, 112941000],
  ['the United Kingdom', 72549.85],
  ['Guatemala', 64652.71, 84900900],
  ['Turkey', 61391.27, 79430900],
  ['Switzerland', 54342.57, 74839600],
];

function maltTradeTexts(rows, direction) {
  return rows.map(([country, value, kilograms]) =>
    `In 2023, ${country} reported about US$${(value / 1000).toFixed(1)} million in gross ${direction} of unroasted malt (HS 110710).${kilograms === undefined ? '' : ` Reported weight: ${(kilograms / 1000).toLocaleString('en-US')} tonnes.`}`
  );
}

const groups = [
  entries('consumption', 'Beer by Numbers', [
    'Kirin estimates global beer consumption at 194.12 million kilolitres in 2024, up 0.5% from 2023. One kilolitre is 1,000 litres.',
    'China ranked first for total beer consumption in 2024, for the 22nd consecutive year. Total volume is different from consumption per person.',
    'Czechia led Kirin\'s 2024 per-person ranking at 148.8 litres per capita. This is a population-level statistic, not a drinking recommendation.',
    'Lithuania placed second in Kirin\'s 2024 ranking of beer consumption per person.',
    'Austria placed third in Kirin\'s 2024 ranking of beer consumption per person.',
    'Ireland placed fourth in Kirin\'s 2024 ranking of beer consumption per person.',
    'Croatia placed fifth in Kirin\'s 2024 ranking of beer consumption per person.',
    'Czechia held first place in Kirin\'s per-person beer consumption ranking for 32 consecutive years, from 1993 through 2024.',
    'Asia accounted for 32.6% of global beer consumption in 2024, the largest regional share in Kirin\'s report.',
    'Asia led Kirin\'s regional beer consumption ranking for the 17th consecutive year in 2024.',
    'India\'s total beer consumption grew 14.6% in 2024, the largest increase among Kirin\'s top 25 consuming countries.',
    'Russia\'s beer consumption increased 9.0% in 2024 compared with 2023, according to Kirin.',
    'Thailand\'s beer consumption increased 5.8% in 2024 compared with 2023, according to Kirin.',
    'South Africa rose from tenth to seventh in Kirin\'s total beer consumption ranking between 2023 and 2024.',
    'South Africa\'s beer consumption increased 4.5% in 2024 compared with 2023, according to Kirin.',
    'Japan ranked eleventh for total beer consumption in 2024, the same position it held in 2023.',
    'Japan\'s 2024 figure was 33.7 litres per capita. Kirin\'s Japanese figures include beer, happo-shu and non-malt beer categories.',
    'Germany fell from eighth to tenth in Kirin\'s per-person consumption ranking between 2023 and 2024.',
    'Slovenia rose from tenth to eighth in Kirin\'s per-person consumption ranking between 2023 and 2024.',
    'Europe\'s beer consumption increased 1.4% in 2024, while Asia\'s decreased 1.4%, according to Kirin.',
    'Central and South America\'s beer consumption increased 1.6% in 2024, according to Kirin.',
    'North America\'s beer consumption decreased 0.5% in 2024, according to Kirin.',
    'Kirin\'s 2024 beer consumption report covers 170 major countries and regions. Its survey period was January to December 2024.',
  ]),
  entries('eu', 'European Beer Industry', [
    'EU countries produced 34.7 billion litres of beer in 2024, including alcoholic, low-alcohol and alcohol-free categories in Eurostat\'s figures.',
    'EU production of beer above 0.5% alcohol reached 32.7 billion litres in 2024.',
    'EU production of beer below 0.5% alcohol or with no alcohol reached 2 billion litres in 2024.',
    'EU production of beer below 0.5% alcohol grew 11.1% in 2024, versus 0.6% growth for beer above 0.5%, according to Eurostat.',
    'Germany led reported EU production of beer above 0.5% alcohol in 2024: 7.2 billion litres, or 22.2% of the EU total.',
    'Spain produced 4.0 billion litres of beer above 0.5% alcohol in 2024, ranking second in Eurostat\'s EU figures.',
    'Poland produced 3.4 billion litres of beer above 0.5% alcohol in 2024, ranking third in Eurostat\'s EU figures.',
    'The Netherlands produced 2.2 billion litres of beer above 0.5% alcohol in 2024, ranking fourth in Eurostat\'s EU figures.',
    'Belgium produced 2.1 billion litres of beer above 0.5% alcohol in 2024, ranking fifth in Eurostat\'s EU figures.',
    'The Netherlands led EU countries for alcoholic beer exports by volume in 2024: 1.5 billion litres, including trade within and outside the EU.',
    'Dutch alcoholic beer exports decreased 12% in 2024 compared with 2023, according to Eurostat.',
    'Germany exported 1.4 billion litres of alcoholic beer in 2024, including trade within and outside the EU.',
    'Belgium exported 1.4 billion litres of alcoholic beer in 2024, including trade within and outside the EU.',
    'Czechia exported 0.6 billion litres of alcoholic beer in 2024, according to Eurostat.',
    'Ireland exported 0.5 billion litres of alcoholic beer in 2024, according to Eurostat.',
    'France led EU countries for alcoholic beer imports by volume in 2024, at 0.8 billion litres.',
    'Italy imported more than 0.7 billion litres of alcoholic beer in 2024, according to Eurostat.',
    'Spain and Germany each imported almost 0.6 billion litres of alcoholic beer in 2024, according to Eurostat.',
    'Dutch and Belgian beer trade figures can include goods passing through their ports: Eurostat calls this the Rotterdam effect.',
    'Eurostat\'s 2024 beer production ranking uses available, non-confidential data. Some countries and production categories have reporting gaps.',
  ]),
  entries('exports', 'Malt on the Move', [
    'France was the leading individual-country exporter of unroasted malt by reported value in WITS for 2023: about US$678.5 million. The EU aggregate is not a country.',
    ...maltTradeTexts(maltExports, 'exports'),
    'Unroasted malt has trade code HS 110710. Roasted malt is a different category, so an unroasted-malt ranking is not a ranking of all malt.',
    'WITS labels these 2023 figures as gross exports. They are not net exports, and value rankings can differ from rankings by weight.',
  ], ['boat-outline', 'leaf-outline']),
  entries('imports', 'Malt Across Borders', [
    'Brazil led WITS\' reported unroasted-malt imports in 2023 by value: about US$928.2 million, with 1.293 billion kilograms reported.',
    ...maltTradeTexts(maltImports, 'imports'),
    'WITS\' 2023 unroasted-malt figures describe reported trade, not how much malt a country produced or used in brewing.',
  ], ['globe-outline', 'leaf-outline']),
  entries('cave', 'Ancient Brewing', [
    'A 2018 Stanford-led study found evidence interpreted as beer brewing in 13,000-year-old stone mortars at Raqefet Cave, near Haifa in present-day Israel.',
    'Raqefet Cave was a Natufian burial site. Researchers suggest its brewing may have been connected with ritual feasts.',
    'Researchers studying Raqefet Cave examined starch residues and microscopic plant particles called phytoliths.',
    'The Raqefet Cave study supports the hypothesis that brewing could have helped motivate cereal cultivation. It does not prove beer alone caused farming.',
  ], ['time-outline', 'leaf-outline']),
  entries('egypt', 'Brewing in Ancient Egypt', [
    'Archaeologists reported an industrial-scale brewery at Abydos, Egypt, in 2021. The complex dates to around 3000 BCE.',
    'Researchers estimated the ancient Abydos brewery could produce approximately 22,000 litres in one batch.',
    'The Abydos brewery may have supplied funerary cults of Egypt\'s first kings. This is an archaeological interpretation, not a modern brewery\'s origin story.',
  ], ['time-outline', 'beer-outline']),
  entries('bottle', 'A Record-Sized Bottle', [
    'Guinness documents a beer-bottle record unveiled in Kent, England, on 27 January 1993: a bottle filled with 625.5 litres of Kingfisher beer.',
    'The documented 1993 bottle stood 2.54 metres tall. It was a record display, not evidence of the largest bottle currently sold in shops.',
  ], ['trophy-outline', 'beer-outline']),
  entries('winter', 'Historical Beer Quote', [
    '"For a quart of ale is a dish for a king." - Autolycus, in William Shakespeare\'s The Winter\'s Tale, Act 4, scene 3. A character\'s song, not dietary advice.',
  ], ['book-outline', 'chatbubble-outline']),
  entries('henry', 'Historical Beer Quote', [
    '"Would I were in an alehouse in London! I would give all my fame for a pot of ale, and safety." - The Boy, in William Shakespeare\'s Henry V, Act 3, scene 2.',
  ], ['book-outline', 'chatbubble-outline']),
  entries('twelfth', 'Historical Beer Quote', [
    '"Dost thou think, because thou art virtuous, there shall be no more cakes and ale?" - Sir Toby, in William Shakespeare\'s Twelfth Night, Act 2, scene 3.',
  ], ['book-outline', 'chatbubble-outline']),
];

export const beerBeyondFacts = [];
for (let round = 0; round < Math.max(...groups.map((group) => group.length)); round += 1) {
  for (const group of groups) {
    if (round < group.length) beerBeyondFacts.push(group[round]);
  }
}
