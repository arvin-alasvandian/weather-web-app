import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import weatherRoute from './routes/weather.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use('/api/weather', weatherRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
