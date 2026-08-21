import { doc, runTransaction, getDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import type { ValidatedApplication } from './recruitmentSchema';
import type { ApplicationStatus } from '@/data/recruitmentStatuses';

interface StatusHistoryEntry {
  status: ApplicationStatus;
  at: Timestamp;
}

export interface RecruitmentApplicationDoc {
  domainCode: string;
  primaryDomain: string;
  secondaryDomain: string | null;
  basicInfo: ValidatedApplication['basicInfo'];
  domainData: Record<string, string>;
  task: Record<string, string>;
  status: ApplicationStatus;
  statusHistory: StatusHistoryEntry[];
  interview: { scheduledAt: Timestamp | null };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

function buildApplicationId(year: number, domainCode: string, sequence: number): string {
  const yy = String(year % 100).padStart(2, '0');
  const seq = String(sequence).padStart(4, '0');
  return `GDG${yy}-${domainCode}-${seq}`;
}

export async function createApplication(input: ValidatedApplication) {
  const now = new Date();
  const year = now.getFullYear();
  const counterKey = `${year}-${input.domainCode}`;
  const counterRef = doc(db, 'recruitment_counters', counterKey);

  try {
    const applicationId = await runTransaction(db, async (transaction) => {
      const counterSnap = await transaction.get(counterRef);
      const nextSequence = ((counterSnap.data()?.count as number | undefined) ?? 0) + 1;
      const newApplicationId = buildApplicationId(year, input.domainCode, nextSequence);
      const applicationRef = doc(db, 'recruitment_applications', newApplicationId);

      const timestamp = Timestamp.now();
      const applicationDoc: RecruitmentApplicationDoc = {
        domainCode: input.domainCode,
        primaryDomain: input.primaryDomain,
        secondaryDomain: input.secondaryDomain,
        basicInfo: input.basicInfo,
        domainData: input.domainData,
        task: input.task,
        status: 'submitted',
        statusHistory: [{ status: 'submitted', at: timestamp }],
        interview: { scheduledAt: null },
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      transaction.set(counterRef, { count: nextSequence });
      transaction.set(applicationRef, applicationDoc);

      return newApplicationId;
    });

    return { success: true as const, applicationId };
  } catch (error) {
    console.error('Error creating recruitment application:', error);
    return { success: false as const, error: 'Failed to submit application. Please try again.' };
  }
}

export interface PublicApplicationView {
  applicationId: string;
  primaryDomain: string;
  status: ApplicationStatus;
  statusHistory: { status: ApplicationStatus; at: string }[];
  task: Record<string, string>;
  interview: { scheduledAt: string | null };
  createdAt: string;
}

export async function getApplicationById(applicationId: string) {
  try {
    const ref = doc(db, 'recruitment_applications', applicationId.trim().toUpperCase());
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      return { success: false as const, error: 'No application found with that ID.' };
    }

    const data = snap.data() as RecruitmentApplicationDoc;

    const view: PublicApplicationView = {
      applicationId: snap.id,
      primaryDomain: data.primaryDomain,
      status: data.status,
      statusHistory: data.statusHistory.map((entry) => ({
        status: entry.status,
        at: entry.at.toDate().toISOString(),
      })),
      task: data.task,
      interview: { scheduledAt: data.interview?.scheduledAt ? data.interview.scheduledAt.toDate().toISOString() : null },
      createdAt: data.createdAt.toDate().toISOString(),
    };

    return { success: true as const, application: view };
  } catch (error) {
    console.error('Error fetching recruitment application:', error);
    return { success: false as const, error: 'Failed to fetch application. Please try again.' };
  }
}
