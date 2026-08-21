'use client'

import { FormField } from '../ui/FormField'
import type { DomainConfig } from '@/data/recruitmentDomains'

interface PreviousWorkStepProps {
	domain: DomainConfig
	values: Record<string, string>
	errors: Record<string, string>
	onChange: (name: string, value: string) => void
}

export function PreviousWorkStep({ domain, values, errors, onChange }: PreviousWorkStepProps) {
	// Domains with a "have you done this before?" gate hide their follow-up
	// fields until the candidate answers Yes.
	const gated = domain.previousWorkFields.some((f) => f.name === 'hasPriorExperience')
	const gateOpen = values.hasPriorExperience === 'Yes'

	const visibleFields = domain.previousWorkFields.filter(
		(field) => !gated || field.name === 'hasPriorExperience' || gateOpen
	)

	return (
		<div className="flex flex-col gap-6">
			<div>
				<h3 className="text-lg font-semibold text-white">{domain.label} — Previous Work</h3>
				<p className="text-sm text-white/50">
					Show us what you&apos;ve built or worked on. Links are fine — no file uploads needed.
				</p>
			</div>

			<div className="grid gap-5">
				{visibleFields.map((field) => (
					<FormField
						key={field.name}
						field={field}
						value={values[field.name] ?? ''}
						error={errors[field.name]}
						onChange={(value) => onChange(field.name, value)}
					/>
				))}
			</div>

			{gated && values.hasPriorExperience === 'No' && (
				<p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/60">
					No prior experience is completely fine — the recruitment task in the next step is what matters most.
				</p>
			)}
		</div>
	)
}
