import assert from 'node:assert/strict';
import { mkdtempSync, rmdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { buildBeerKnowledge } from '../tools/buildBeerKnowledge.mjs';

test('knowledge entries share sources and do not acquire unseen handbook attribution', () => {
  const directory = mkdtempSync(join(tmpdir(), 'pint-knowledge-'));
  const destination = join(directory, 'knowledge.sqlite');
  const source = { name: 'Kirin Holdings', year: 2024, url: 'https://www.kirinholdings.com/en/newsroom/release/2025/1222_01.html' };
  try {
    buildBeerKnowledge(destination, [
      { id: 'sample-a', title: 'Sample A', text: 'Original summary A.', icons: ['beer-outline'], source },
      { id: 'sample-b', title: 'Sample B', text: 'Original summary B.', icons: ['globe-outline'], source },
    ]);
    const database = new DatabaseSync(destination);
    try {
      assert.equal(database.prepare("SELECT COUNT(DISTINCT SourceID) AS count FROM RecordSources WHERE RecordID LIKE 'beyond-%'").get().count, 1);
      assert.equal(database.prepare('SELECT COUNT(*) AS count FROM KnowledgeRecords r LEFT JOIN RecordSources s ON s.RecordID = r.RecordID WHERE s.RecordID IS NULL').get().count, 0);
      assert.equal(database.prepare('SELECT COUNT(*) AS count FROM RecordSources WHERE SourceID = 1').get().count, 0);
      assert.equal(database.prepare('SELECT PublicationYear FROM ReferenceSources WHERE URL = ?').get(source.url).PublicationYear, 2025);
      assert.deepEqual(database.prepare('SELECT DISTINCT ReferenceYear FROM BeyondEntries').all().map((row) => row.ReferenceYear), [2024]);
      assert.deepEqual(database.prepare('PRAGMA foreign_key_check').all(), []);
    } finally {
      database.close();
    }
    assert.throws(() => buildBeerKnowledge(destination, []), /Refusing to overwrite/);
  } finally {
    rmSync(join(directory, 'knowledge.sqlite'), { force: true });
    rmdirSync(directory);
  }
});

test('public-domain quote text is stored separately from the original summary', () => {
  const directory = mkdtempSync(join(tmpdir(), 'pint-quote-'));
  const destination = join(directory, 'knowledge.sqlite');
  const quote = 'For a quart of ale is a dish for a king.';
  try {
    buildBeerKnowledge(destination, [{
      id: 'winter-0', title: 'Historical Beer Quote',
      text: `"${quote}" - Autolycus, in Shakespeare's The Winter's Tale, Act 4, scene 3.`,
      icons: ['book-outline'],
      source: { name: 'Folger Shakespeare Library', url: 'https://www.folger.edu/explore/shakespeares-works/the-winters-tale/read/4/3/' },
    }]);
    const database = new DatabaseSync(destination);
    try {
      assert.equal(database.prepare('SELECT QuotedText FROM HistoricalQuotes').get().QuotedText, quote);
      const { Summary } = database.prepare("SELECT Summary FROM KnowledgeRecords WHERE RecordID = 'beyond-winter-0'").get();
      assert.ok(!Summary.includes(quote));
      assert.match(Summary, /Autolycus/);
    } finally {
      database.close();
    }
  } finally {
    rmSync(join(directory, 'knowledge.sqlite'), { force: true });
    rmdirSync(directory);
  }
});
