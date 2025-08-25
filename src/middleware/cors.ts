import cors from 'cors';

export const corsOptions = cors({
  origin: ['https://your-frontend-domain.com'],
  optionsSuccessStatus: 200
});