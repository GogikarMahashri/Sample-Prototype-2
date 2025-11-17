'use server';

/**
 * @fileOverview Implements a voice assistant that reads out the patient's full medication schedule.
 *
 * - readMedicationSchedule - A function that orchestrates the medication schedule reading process.
 * - ReadMedicationScheduleInput - The input type for the readMedicationSchedule function.
 * - ReadMedicationScheduleOutput - The return type for the readMedicationSchedule function.
 */

import {ai} from '@/ai/genkit';
import {medicationSchedule, type Medication} from '@/lib/data';
import {z} from 'genkit';
import wav from 'wav';
import { Readable } from 'stream';


const ReadMedicationScheduleInputSchema = z.object({
  preferredLanguage: z.string().describe('The preferred language for the voice assistant to use (e.g., en-US, es-ES).'),
});
export type ReadMedicationScheduleInput = z.infer<typeof ReadMedicationScheduleInputSchema>;

const ReadMedicationScheduleOutputSchema = z.object({
  audioUri: z.string().describe('The audio URI containing the medication schedule in the preferred language.'),
});
export type ReadMedicationScheduleOutput = z.infer<typeof ReadMedicationScheduleOutputSchema>;

export async function readMedicationSchedule(input: ReadMedicationScheduleInput): Promise<ReadMedicationScheduleOutput> {
  return readMedicationScheduleFlow(input);
}

function formatScheduleForTTS(schedule: Medication[]): string {
    const groupedByTime = schedule.reduce((acc, med) => {
        if (!acc[med.time]) {
            acc[med.time] = [];
        }
        acc[med.time].push(med);
        return acc;
    }, {} as Record<string, Medication[]>);

    let ttsString = "Here is your medication schedule for today. ";
    
    if (groupedByTime['Morning']) {
        ttsString += "In the morning, you need to take: ";
        ttsString += groupedByTime['Morning'].map(med => `${med.name} ${med.dosage}`).join(', ');
        ttsString += ". ";
    }
    if (groupedByTime['Afternoon']) {
        ttsString += "In the afternoon: ";
        ttsString += groupedByTime['Afternoon'].map(med => `${med.name} ${med.dosage}`).join(', ');
        ttsString += ". ";
    }
    if (groupedByTime['Night']) {
        ttsString += "At night: ";
        ttsString += groupedByTime['Night'].map(med => `${med.name} ${med.dosage}`).join(', ');
        ttsString += ". ";
    }

    return ttsString;
}


const readMedicationScheduleFlow = ai.defineFlow(
  {
    name: 'readMedicationScheduleFlow',
    inputSchema: ReadMedicationScheduleInputSchema,
    outputSchema: ReadMedicationScheduleOutputSchema,
  },
  async (input) => {
    const scheduleText = formatScheduleForTTS(medicationSchedule);
    
    // Map language code to a specific voice
    const languageToVoice: Record<string, string> = {
        'en-US': 'Algenib', // English
        'hi-IN': 'Polis',   // Hindi
        'te-IN': 'Polis',   // Telugu (using Hindi voice as a fallback if specific Telugu not available, Polis supports it)
        'es-ES': 'Cursa',   // Spanish
    };

    const voiceName = languageToVoice[input.preferredLanguage] || 'Algenib'; // Default to English voice

    const {media} = await ai.generate({
      model: ai.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: voiceName},
          },
        },
      },
      prompt: scheduleText,
    });

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const audioUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {audioUri};
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', (chunk: Buffer) => {
      bufs.push(chunk);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    const stream = new Readable();
    stream.push(pcmData);
    stream.push(null); // Signal end of stream
    stream.pipe(writer);
  });
}
