import Papa from 'papaparse';

const GOOGLE_SHEETS_CSV_URL = 'https://docs.google.com/spreadsheets/d/1v7yLDJQFsbqMFU8rE1MFpvip__X56FtD5cK-e73wCZM/export?format=csv&gid=270872051';

export const fetchProducts = () => {
  return new Promise((resolve, reject) => {
    Papa.parse(GOOGLE_SHEETS_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Filter out any rows that don't have a valid Product Name
        const validData = results.data.filter(item => item['Product Name'] && item['Product Name'].trim() !== '');
        resolve(validData);
      },
      error: (error) => {
        console.error('Error fetching standard CSV from Google Sheets', error);
        reject(error);
      }
    });
  });
};
