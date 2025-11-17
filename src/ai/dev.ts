import { config } from 'dotenv';
config();

import '@/ai/flows/symptom-checker-analysis.ts';
import '@/ai/flows/voice-assistant-medication-instructions.ts';
import '@/ai/flows/read-medication-schedule.ts';
