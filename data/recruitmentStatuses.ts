export type ApplicationStatus =
	| 'submitted'
	| 'under_review'
	| 'shortlisted'
	| 'interview'
	| 'selected'
	| 'rejected'

export interface StatusStep {
	status: ApplicationStatus
	label: string
	description: string
}

// The 5 journey stages shown on the tracker. 'selected'/'rejected' both
// render as the completed "Final Decision" step, just with different outcome text.
export const APPLICATION_JOURNEY: StatusStep[] = [
	{ status: 'submitted', label: 'Submitted', description: 'Your application has been received.' },
	{ status: 'under_review', label: 'Under Review', description: 'Our team is reviewing your application.' },
	{ status: 'shortlisted', label: 'Shortlisted', description: "You've been shortlisted for the next round." },
	{ status: 'interview', label: 'Interview', description: 'Interview stage.' },
	{ status: 'selected', label: 'Final Decision', description: 'Final decision on your application.' },
]

const STATUS_ORDER: ApplicationStatus[] = [
	'submitted',
	'under_review',
	'shortlisted',
	'interview',
	'selected',
]

export function statusIndex(status: ApplicationStatus): number {
	if (status === 'rejected') return STATUS_ORDER.length - 1
	return STATUS_ORDER.indexOf(status)
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
	submitted: 'Submitted',
	under_review: 'Under Review',
	shortlisted: 'Shortlisted',
	interview: 'Interview',
	selected: 'Selected',
	rejected: 'Not Selected',
}
