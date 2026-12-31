// Adds a notice to news.json, or takes the last one back. Reads ACTION, TITLE, MESSAGE.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const { ACTION, TITLE = '', MESSAGE = '' } = process.env;
let list = existsSync('news.json') ? JSON.parse(readFileSync('news.json', 'utf8')) : [];
const stop = (why) => {
  console.error(why);
  process.exit(1);
};

if (ACTION === 'Take back the last notice') {
  if (!list.length) stop('There is no notice to take back.');
  list = list.slice(0, -1);
} else {
  const title = TITLE.trim();
  const body = MESSAGE.trim();
  if (!title || !body) stop('Write both a title and a message.');
  if (title.length > 80) stop(`The title is ${title.length} characters. Keep it to 80.`);
  if (body.length > 400) stop(`The message is ${body.length} characters. Keep it to 400.`);
  const at = new Date().toISOString();
  list = [...list, { id: at.replace(/\D/g, ''), date: at.slice(0, 10), title, body }].slice(-20);
}
writeFileSync('news.json', JSON.stringify(list, null, 2) + '\n');
