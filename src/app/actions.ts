'use server';

import {
  symptomCheckerAnalysis,
  SymptomCheckerInput,
} from '@/ai/flows/symptom-checker-analysis';
import {
  voiceAssistantReadsMedicationInstructions,
  VoiceAssistantReadsMedicationInstructionsInput,
} from '@/ai/flows/voice-assistant-medication-instructions';
import {
    readMedicationSchedule,
    ReadMedicationScheduleInput,
} from '@/ai/flows/read-medication-schedule';

export async function handleSymptomCheck(input: SymptomCheckerInput) {
  try {
    const result = await symptomCheckerAnalysis(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to analyze symptoms.' };
  }
}

export async function handleVoiceInstructions(input: VoiceAssistantReadsMedicationInstructionsInput) {
  try {
    const result = await voiceAssistantReadsMedicationInstructions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate voice instructions.' };
  }
}

export async function handleReadSchedule(input: ReadMedicationScheduleInput) {
    try {
      const result = await readMedicationSchedule(input);
      return { success: true, data: result };
    } catch (error) {
      console.error(error);
      return { success: false, error: 'Failed to generate voice instructions for schedule.' };
    }
}
