// src/server/writeData.ts

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const accountsPath = path.join(__dirname, '../data/accounts.json');
const transactionsPath = path.join(__dirname, '../data/transactions.json');

export function saveData(accounts: any[], transactions: any[]) {
  try {
    fs.writeFileSync(accountsPath, JSON.stringify(accounts, null, 2) + '\n');
    fs.writeFileSync(transactionsPath, JSON.stringify(transactions, null, 2) + '\n');
    console.log('✅ Data saved to JSON files');
  } catch (error) {
    console.error('❌ Failed to save data:', error);
  }
}