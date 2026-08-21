'use client'

import { getDomainByKey, type DomainConfig } from '@/data/recruitmentDomains'
import { BASIC_INFO_FIELDS } from './BasicInfoStep'

interface ReviewStepProps {
	domain: DomainConfig
	basicInfo: Record<string, string>
	secondaryDomain: string
	domainData: Record<string, string>
	task: Record<string, string>
}

function ReviewSection({ title, rows }: { title: string; rows: { label: string; value: string }[] }) {
	const filled = rows.filter((row) => row.value.trim().length > 0)
	if (filled.length === 0) return null

	return (
		<div className="flex flex-col gap-3">
			<h4 className="text-sm font-semibold uppercase tracking-wider text-white/40">{title}</h4>
			<dl className="grid gap-3">
				{filled.map((row) => (
					<div key={row.label} className="grid gap-1 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-4">
						<dt className="text-sm text-white/50">{row.label}</dt>
						<dd className="text-sm break-words text-white">{row.value}</dd>
					</div>
				))}
			</dl>
		</div>
	)
}

export function ReviewStep({ domain, basicInfo, secondaryDomain, domainData, task }: ReviewStepProps) {
	const secondary = secondaryDomain ? getDomainByKey(secondaryDomain)?.label : ''

	return (
		<div className="flex flex-col gap-8">
			<div>
				<h3 className="text-lg font-semibold text-white">Review your application</h3>
				<p className="text-sm text-white/50">Check everything over — you can go back to edit any step.</p>
			</div>

			<ReviewSection
				title="Basic Information"
				rows={BASIC_INFO_FIELDS.map((field) => ({ label: field.label, value: basicInfo[field.name] ?? '' }))}
			/>

			<ReviewSection
				title="Domain"
				rows={[
					{ label: 'Primary Domain', value: domain.label },
					{ label: 'Secondary Domain', value: secondary ?? '' },
				]}
			/>

			<ReviewSection
				title="Previous Work"
				rows={domain.previousWorkFields.map((field) => ({ label: field.label, value: domainData[field.name] ?? '' }))}
			/>

			<ReviewSection
				title="Recruitment Task"
				rows={domain.task.submissionFields.map((field) => ({ label: field.label, value: task[field.name] ?? '' }))}
			/>
		</div>
	)
}
