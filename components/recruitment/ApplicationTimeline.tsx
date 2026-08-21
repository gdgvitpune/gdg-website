'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { APPLICATION_JOURNEY, statusIndex, STATUS_LABELS, type ApplicationStatus } from '@/data/recruitmentStatuses'

interface ApplicationTimelineProps {
	status: ApplicationStatus
	statusHistory: { status: ApplicationStatus; at: string }[]
	interviewScheduledAt?: string | null
}

function formatDate(iso: string): string {
	return new Date(iso).toLocaleString('en-IN', {
		day: 'numeric',
		month: 'short',
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
	})
}

export function ApplicationTimeline({ status, statusHistory, interviewScheduledAt }: ApplicationTimelineProps) {
	const currentIndex = statusIndex(status)
	const isRejected = status === 'rejected'

	const historyByStatus = new Map(statusHistory.map((entry) => [entry.status, entry.at]))

	return (
		<ol className="flex flex-col">
			{APPLICATION_JOURNEY.map((step, index) => {
				const isComplete = index < currentIndex
				const isCurrent = index === currentIndex
				const isFinalStep = index === APPLICATION_JOURNEY.length - 1
				const timestamp = historyByStatus.get(step.status) ?? (isFinalStep ? historyByStatus.get('rejected') : undefined)

				const label = isFinalStep && isCurrent ? STATUS_LABELS[status] : step.label
				const accent = isFinalStep && isRejected && isCurrent ? '#DB4437' : isComplete ? '#0F9D58' : '#4285F4'

				return (
					<li key={step.status} className="flex gap-4">
						<div className="flex flex-col items-center">
							<div
								className={cn(
									'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
									!isComplete && !isCurrent && 'border-white/20 bg-transparent'
								)}
								style={isComplete || isCurrent ? { borderColor: accent, backgroundColor: `${accent}33` } : undefined}
							>
								{isComplete ? (
									<Check className="h-4 w-4" style={{ color: accent }} />
								) : isCurrent ? (
									<div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
								) : (
									<div className="h-2 w-2 rounded-full bg-white/20" />
								)}
							</div>
							{index < APPLICATION_JOURNEY.length - 1 && (
								<div className={cn('w-0.5 flex-1 min-h-12', isComplete ? 'bg-[#0F9D58]/50' : 'bg-white/10')} />
							)}
						</div>

						<div className={cn('pb-8', index === APPLICATION_JOURNEY.length - 1 && 'pb-0')}>
							<p className={cn('font-medium', isComplete || isCurrent ? 'text-white' : 'text-white/40')}>{label}</p>
							<p className={cn('mt-0.5 text-sm', isComplete || isCurrent ? 'text-white/50' : 'text-white/25')}>
								{step.status === 'interview' && isCurrent && interviewScheduledAt
									? `Scheduled: ${formatDate(interviewScheduledAt)}`
									: step.description}
							</p>
							{timestamp && <p className="mt-1 text-xs text-white/40">{formatDate(timestamp)}</p>}
							{!timestamp && !isComplete && !isCurrent && <p className="mt-1 text-xs text-white/25">Pending</p>}
						</div>
					</li>
				)
			})}
		</ol>
	)
}
