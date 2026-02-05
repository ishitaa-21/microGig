import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-fair-task-price.ts';
import '@/ai/flows/warn-about-unsafe-tasks.ts';