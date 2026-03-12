import fs from 'node:fs/promises';
import path from 'node:path';
import Papa from 'papaparse';

export type StandardRow = {
  framework: string;
  standard_number: string;
  title: string;
  description: string;
  category: string;
  requires_policy: string;
  requires_proof: string;
  bundle_key: string;
};

export async function loadStandardsFromCsv() {
  const csvPath = path.join(process.cwd(), 'data', 'calea_standards_seed.csv');
  const raw = await fs.readFile(csvPath, 'utf8');
  const parsed = Papa.parse<StandardRow>(raw, {
    header: true,
    skipEmptyLines: true
  });

  return parsed.data.map((row) => ({
    standard_id: row.standard_number,
    chapter: row.category,
    title: row.title,
    description: row.description
  }));
}
