import express from 'express';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const host = process.env.HOST ?? '0.0.0.0';
const port = Number(process.env.PORT ?? 13100);

app.get('/alive', (_, res) => res.json({ status: 'ok' }));
app.get('/ready', (_, res) => res.json({ status: 'ok' }));

app.get('/config', (_, res) => {
  res.set('Cache-Control', 'no-store').json({
    serverUrl: process.env.SERVER_URL ?? 'http://localhost:13000',
    apiVersion: process.env.API_VERSION ?? '/api/v1',
    apiDateFormat: process.env.API_DATE_FORMAT ?? 'YYYY-MM-DD',
    apiTimeFormat: process.env.API_TIME_FORMAT ?? 'HH:mm:ss',
    durationFormat: process.env.DURATION_FORMAT ?? 'm[m]s[s]',
    pickerDateFormat: process.env.PICKER_DATE_FORMAT ?? 'dd.MM.yyyy',
    pickerTimeFormat: process.env.PICKER_TIME_FORMAT ?? 'HH:mm',
  });
});

app.use(express.static(dist));
app.get('/{*splat}', (_, res) => res.sendFile(join(dist, 'index.html')));

app.listen(port, host, () => {
  console.log(`Capacity Planner panel listening on port ${port}`);
});
