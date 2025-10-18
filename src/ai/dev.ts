'use client';
import { config } from 'dotenv';
config();

import '@/ai/flows/predict-future-energy-levels.ts';
import '@/ai/flows/predict-health-risks-and-alert-user.ts';
import '@/ai/flows/map-mental-stress-patterns.ts';
import '@/ai/flows/generate-diet-plan.ts';
import '@/ai/flows/refine-diet-plan.ts';
import '@/ai/flows/refine-health-prediction.ts';
