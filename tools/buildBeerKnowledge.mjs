import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { beerBeyondFacts } from '../src/data/beerBeyondFacts.js';

const publicationYears = {
  'Kirin Holdings': 2025,
  Eurostat: 2025,
  'Stanford University': 2018,
  'Princeton University': 2021,
};

export function buildBeerKnowledge(destination, entries = beerBeyondFacts) {
  if (existsSync(destination)) throw new Error(`Refusing to overwrite existing database: ${destination}`);
  const database = new DatabaseSync(destination);
  try {
    database.exec('PRAGMA foreign_keys = ON; BEGIN');
    database.exec(readFileSync(new URL('../data/beerKnowledge.sql', import.meta.url), 'utf8'));
    for (const [position, entry] of entries.entries()) {
      const source = entry.source;
      const historicalQuote = source.name === 'Folger Shakespeare Library';
      database.prepare(`INSERT OR IGNORE INTO ReferenceSources
        (Title, Author, PublicationType, PublicationYear, URL, MetadataStatus)
        VALUES (?, ?, ?, ?, ?, 'verified')`).run(
        source.name,
        historicalQuote ? 'William Shakespeare' : source.name,
        historicalQuote ? 'primary_text' : 'web_reference',
        publicationYears[source.name] ?? null,
        source.url
      );
      const { SourceID } = database.prepare('SELECT SourceID FROM ReferenceSources WHERE URL = ?').get(source.url);
      const recordID = `beyond-${entry.id}`;
      let summary = entry.text;
      let quotedText;
      let attribution;
      if (historicalQuote) {
        const boundary = summary.indexOf('" - ');
        if (!summary.startsWith('"') || boundary < 0) throw new Error(`Missing quote attribution: ${entry.id}`);
        quotedText = summary.slice(1, boundary);
        attribution = summary.slice(boundary + 4);
        summary = `Literary ale reference: ${attribution}`;
      }
      database.prepare("INSERT INTO KnowledgeRecords VALUES (?, ?, 'verified')").run(recordID, summary);
      database.prepare('INSERT INTO BeyondEntries VALUES (?, ?, ?, ?, ?)').run(entry.id, entry.title, position, source.year ?? null, recordID);
      database.prepare("INSERT INTO RecordSources VALUES (?, ?, '')").run(recordID, SourceID);
      for (const [index, icon] of entry.icons.entries()) {
        database.prepare('INSERT INTO BeyondEntryIcons VALUES (?, ?, ?)').run(entry.id, index, icon);
      }
      if (historicalQuote) {
        database.prepare("INSERT INTO HistoricalQuotes VALUES (?, ?, ?, 'public_domain')").run(entry.id, quotedText, attribution);
      }
    }
    if (database.prepare('PRAGMA foreign_key_check').all().length) {
      throw new Error('Knowledge database contains broken source or record links.');
    }
    const { count } = database.prepare(`SELECT COUNT(*) AS count FROM KnowledgeRecords r WHERE NOT EXISTS
      (SELECT 1 FROM RecordSources c WHERE c.RecordID = r.RecordID)`).get();
    if (count) throw new Error('Every knowledge record must have source attribution.');
    database.exec('COMMIT');
  } finally {
    database.close();
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  if (!process.argv[2]) throw new Error(`Usage: node ${fileURLToPath(import.meta.url)} <new-output.sqlite>`);
  buildBeerKnowledge(resolve(process.argv[2]));
  console.log('Created source-attributed beer knowledge database.');
}
