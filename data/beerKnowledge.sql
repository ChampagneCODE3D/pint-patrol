PRAGMA foreign_keys = ON;

CREATE TABLE ReferenceSources (
  SourceID INTEGER PRIMARY KEY,
  Title TEXT NOT NULL,
  Author TEXT,
  PublicationType TEXT NOT NULL,
  PublicationYear INTEGER,
  URL TEXT UNIQUE,
  MetadataStatus TEXT NOT NULL CHECK (MetadataStatus IN ('verified', 'user_provided'))
);

CREATE TABLE KnowledgeRecords (
  RecordID TEXT PRIMARY KEY,
  Summary TEXT NOT NULL,
  VerificationStatus TEXT NOT NULL CHECK (VerificationStatus IN ('verified', 'book_only', 'unverified'))
);

CREATE TABLE RecordSources (
  RecordID TEXT NOT NULL REFERENCES KnowledgeRecords(RecordID),
  SourceID INTEGER NOT NULL REFERENCES ReferenceSources(SourceID),
  Locator TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (RecordID, SourceID, Locator)
);

CREATE TABLE BeerStyles (
  StyleID TEXT PRIMARY KEY,
  StyleName TEXT NOT NULL UNIQUE,
  OriginCountry TEXT,
  ClassificationScheme TEXT NOT NULL,
  TypicalABVLow REAL,
  TypicalABVHigh REAL,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID),
  CHECK ((TypicalABVLow IS NULL AND TypicalABVHigh IS NULL) OR
    (TypicalABVLow IS NOT NULL AND TypicalABVHigh IS NOT NULL AND
      TypicalABVLow >= 0 AND TypicalABVHigh <= 100 AND TypicalABVLow <= TypicalABVHigh))
);

CREATE TABLE StyleCharacteristics (
  CharacteristicID TEXT PRIMARY KEY,
  StyleID TEXT NOT NULL REFERENCES BeerStyles(StyleID),
  CharacteristicType TEXT NOT NULL CHECK (CharacteristicType IN ('bitterness', 'color', 'body', 'fermentation')),
  Classification TEXT NOT NULL,
  RangeLow REAL,
  RangeHigh REAL,
  Unit TEXT,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID),
  CHECK ((RangeLow IS NULL AND RangeHigh IS NULL AND Unit IS NULL) OR
    (RangeLow IS NOT NULL AND RangeHigh IS NOT NULL AND Unit IS NOT NULL AND
      RangeLow >= 0 AND RangeLow <= RangeHigh))
);

CREATE TABLE FlavorProfiles (
  FlavorID TEXT PRIMARY KEY,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeerStyleFlavorProfiles (
  StyleID TEXT NOT NULL REFERENCES BeerStyles(StyleID),
  FlavorID TEXT NOT NULL REFERENCES FlavorProfiles(FlavorID),
  RecordID TEXT NOT NULL REFERENCES KnowledgeRecords(RecordID),
  PRIMARY KEY (StyleID, FlavorID)
);

CREATE TABLE AromaProfiles (
  AromaID TEXT PRIMARY KEY,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeerStyleAromaProfiles (
  StyleID TEXT NOT NULL REFERENCES BeerStyles(StyleID),
  AromaID TEXT NOT NULL REFERENCES AromaProfiles(AromaID),
  RecordID TEXT NOT NULL REFERENCES KnowledgeRecords(RecordID),
  PRIMARY KEY (StyleID, AromaID)
);

CREATE TABLE GlasswareTypes (
  GlasswareID TEXT PRIMARY KEY,
  GlasswareName TEXT NOT NULL UNIQUE,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeerStyleGlassware (
  StyleID TEXT NOT NULL REFERENCES BeerStyles(StyleID),
  GlasswareID TEXT NOT NULL REFERENCES GlasswareTypes(GlasswareID),
  RecordID TEXT NOT NULL REFERENCES KnowledgeRecords(RecordID),
  PRIMARY KEY (StyleID, GlasswareID)
);

CREATE TABLE FoodItems (
  FoodID TEXT PRIMARY KEY,
  FoodName TEXT NOT NULL UNIQUE
);

CREATE TABLE FoodPairings (
  StyleID TEXT NOT NULL REFERENCES BeerStyles(StyleID),
  FoodID TEXT NOT NULL REFERENCES FoodItems(FoodID),
  RecordID TEXT NOT NULL REFERENCES KnowledgeRecords(RecordID),
  PRIMARY KEY (StyleID, FoodID)
);

CREATE TABLE BrewingTerminology (
  TermID TEXT PRIMARY KEY,
  TermName TEXT NOT NULL UNIQUE,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE TastingVocabulary (
  TermID TEXT PRIMARY KEY,
  TermName TEXT NOT NULL UNIQUE,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeerHistoryTopics (
  TopicID TEXT PRIMARY KEY,
  TopicName TEXT NOT NULL,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE ServingRecommendations (
  RecommendationID TEXT PRIMARY KEY,
  StyleID TEXT REFERENCES BeerStyles(StyleID),
  GlasswareID TEXT REFERENCES GlasswareTypes(GlasswareID),
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeyondEntries (
  EntryID TEXT PRIMARY KEY,
  Title TEXT NOT NULL,
  SortOrder INTEGER NOT NULL UNIQUE,
  ReferenceYear INTEGER,
  RecordID TEXT NOT NULL UNIQUE REFERENCES KnowledgeRecords(RecordID)
);

CREATE TABLE BeyondEntryIcons (
  EntryID TEXT NOT NULL REFERENCES BeyondEntries(EntryID),
  Position INTEGER NOT NULL CHECK (Position >= 0),
  IconName TEXT NOT NULL,
  PRIMARY KEY (EntryID, Position)
);

CREATE TABLE HistoricalQuotes (
  QuoteID TEXT PRIMARY KEY REFERENCES BeyondEntries(EntryID),
  QuotedText TEXT NOT NULL,
  Attribution TEXT NOT NULL,
  CopyrightStatus TEXT NOT NULL CHECK (CopyrightStatus = 'public_domain')
);

CREATE VIEW BeerStyleInformation AS
SELECT s.*, r.Summary AS DescriptionSummary, r.VerificationStatus
FROM BeerStyles s JOIN KnowledgeRecords r ON r.RecordID = s.RecordID;

CREATE VIEW KnowledgeAttribution AS
SELECT r.RecordID, r.VerificationStatus, s.SourceID, s.Title, s.Author,
  s.PublicationType, s.PublicationYear, s.URL, s.MetadataStatus, c.Locator
FROM KnowledgeRecords r
JOIN RecordSources c ON c.RecordID = r.RecordID
JOIN ReferenceSources s ON s.SourceID = c.SourceID;

INSERT INTO ReferenceSources
  (SourceID, Title, Author, PublicationType, PublicationYear, URL, MetadataStatus)
VALUES
  (1, 'The Beer Drinker''s Handbook', 'Kevin Trahar', 'book', 2002, NULL, 'user_provided'),
  (2, 'BJCP 2021 Style Guidelines: German Pils (5D)', 'Beer Judge Certification Program',
    'style_guideline', 2021, 'https://www.bjcp.org/style/2021/5/5D/german-pils/', 'verified'),
  (3, 'BJCP 2021 Style Guidelines: Irish Stout (15B)', 'Beer Judge Certification Program',
    'style_guideline', 2021, 'https://www.bjcp.org/style/2021/15/15B/irish-stout/', 'verified'),
  (4, 'BJCP 2021 Style Guidelines: American IPA (21A)', 'Beer Judge Certification Program',
    'style_guideline', 2021, 'https://www.bjcp.org/style/2021/21/21A/', 'verified');

INSERT INTO KnowledgeRecords VALUES
  ('style-5d', 'A German lager style with a pale malt base, noticeable hop bitterness and a dry finish. The numerical ranges here belong to BJCP 2021, not every beer sold under this name.', 'verified'),
  ('style-15b', 'An Irish stout style whose dark grains create roast-led flavours. Its balance and texture vary; a nitrogen dispense can change mouthfeel. These ranges use BJCP 2021.', 'verified'),
  ('style-21a', 'An American IPA style that gives hops the leading role while malt supports the balance. Hop varieties can produce different sensory profiles. These ranges use BJCP 2021.', 'verified'),
  ('bitterness-5d', 'BJCP 2021 describes German Pils bitterness as medium to high and gives a range of 22 to 40 IBU. IBU is not a complete measure of perceived bitterness.', 'verified'),
  ('bitterness-15b', 'BJCP 2021 gives Irish Stout a bitterness range of 25 to 45 IBU, alongside roast character that also affects sensory balance.', 'verified'),
  ('bitterness-21a', 'BJCP 2021 gives American IPA a range of 40 to 70 IBU and describes a strongly hop-led balance.', 'verified'),
  ('color-5d', 'BJCP 2021 places German Pils at 2 to 4 SRM: a pale style. SRM and EBC are different colour scales.', 'verified'),
  ('color-15b', 'BJCP 2021 places Irish Stout at 25 to 40 SRM, covering very dark brown to a black-looking appearance.', 'verified'),
  ('color-21a', 'BJCP 2021 places American IPA at 6 to 14 SRM, with gold through light reddish-amber appearances.', 'verified'),
  ('flavor-roast', 'Coffee-like and unsweetened-chocolate-like notes can describe the taste of roasted grains. Such vocabulary describes perception, not necessarily added ingredients.', 'verified'),
  ('flavor-hop', 'Hop flavour may evoke citrus, pine or tropical fruit, depending on the varieties and brewing choices.', 'verified'),
  ('aroma-herbal', 'Herbal, floral or spicy scents are useful descriptors for some hop aromas.', 'verified'),
  ('aroma-roast', 'Coffee-like or cocoa-like scents can describe a roast-led aroma.', 'verified'),
  ('aroma-hop', 'Citrus-like, pine-like and fruit-like aromas are examples of hop descriptors, not requirements for every IPA.', 'verified');

INSERT INTO BeerStyles VALUES
  ('bjcp-2021-5d', 'German Pils', 'Germany', 'BJCP 2021 / 5D', 4.4, 5.2, 'style-5d'),
  ('bjcp-2021-15b', 'Irish Stout', 'Ireland', 'BJCP 2021 / 15B', 3.8, 5.0, 'style-15b'),
  ('bjcp-2021-21a', 'American IPA', 'United States', 'BJCP 2021 / 21A', 5.5, 7.5, 'style-21a');

INSERT INTO StyleCharacteristics VALUES
  ('5d-ibu', 'bjcp-2021-5d', 'bitterness', 'medium to high', 22, 40, 'IBU', 'bitterness-5d'),
  ('15b-ibu', 'bjcp-2021-15b', 'bitterness', 'medium to high', 25, 45, 'IBU', 'bitterness-15b'),
  ('21a-ibu', 'bjcp-2021-21a', 'bitterness', 'medium-high to very high', 40, 70, 'IBU', 'bitterness-21a'),
  ('5d-srm', 'bjcp-2021-5d', 'color', 'pale', 2, 4, 'SRM', 'color-5d'),
  ('15b-srm', 'bjcp-2021-15b', 'color', 'very dark', 25, 40, 'SRM', 'color-15b'),
  ('21a-srm', 'bjcp-2021-21a', 'color', 'gold to light reddish amber', 6, 14, 'SRM', 'color-21a');

INSERT INTO FlavorProfiles VALUES ('roast', 'flavor-roast'), ('hop', 'flavor-hop');
INSERT INTO AromaProfiles VALUES
  ('herbal', 'aroma-herbal'), ('roast', 'aroma-roast'), ('hop', 'aroma-hop');
INSERT INTO BeerStyleFlavorProfiles VALUES
  ('bjcp-2021-15b', 'roast', 'flavor-roast'), ('bjcp-2021-21a', 'hop', 'flavor-hop');
INSERT INTO BeerStyleAromaProfiles VALUES
  ('bjcp-2021-5d', 'herbal', 'aroma-herbal'),
  ('bjcp-2021-15b', 'roast', 'aroma-roast'),
  ('bjcp-2021-21a', 'hop', 'aroma-hop');
INSERT INTO TastingVocabulary VALUES
  ('roast', 'Roast-led', 'flavor-roast'), ('herbal', 'Herbal', 'aroma-herbal');

INSERT INTO RecordSources VALUES
  ('style-5d', 2, 'Overall Impression; History; Vital Statistics'),
  ('style-15b', 3, 'Overall Impression; History; Vital Statistics'),
  ('style-21a', 4, 'Overall Impression; History; Vital Statistics'),
  ('bitterness-5d', 2, 'Flavor; Vital Statistics'),
  ('bitterness-15b', 3, 'Flavor; Vital Statistics'),
  ('bitterness-21a', 4, 'Flavor; Vital Statistics'),
  ('color-5d', 2, 'Appearance; Vital Statistics'),
  ('color-15b', 3, 'Appearance; Vital Statistics'),
  ('color-21a', 4, 'Appearance; Vital Statistics'),
  ('flavor-roast', 3, 'Flavor; Characteristic Ingredients'),
  ('flavor-hop', 4, 'Flavor'),
  ('aroma-herbal', 2, 'Aroma'),
  ('aroma-roast', 3, 'Aroma'),
  ('aroma-hop', 4, 'Aroma');
