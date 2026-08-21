'use client'

import { FormField } from '../ui/FormField'
import type { DomainConfig } from '@/data/recruitmentDomains'

interface TaskStepProps {
	domain: DomainConfig
	values: Record<string, string>
	errors: Record<string, string>
	onChange: (name: string, value: string) => void
}

export function TaskStep({ domain, values, errors, onChange }: TaskStepProps) {
	return (
		<div className="flex flex-col gap-6">
			<div>
				<h3 className="text-lg font-semibold text-white">Recruitment Task</h3>
				<p className="text-sm text-white/50">Your task for {domain.label}.</p>
			</div>

			<div className="rounded-xl border border-[#F9AB00]/30 bg-[#F9AB00]/10 px-5 py-4">
				<p className="text-sm font-medium text-[#F9AB00]">Task</p>
				<p className="mt-1 text-white">{domain.task.prompt}</p>
			</div>

			<div className="grid gap-5">
				{domain.task.submissionFields.map((field) => (
					<FormField
						key={field.name}
						field={field}
						value={values[field.name] ?? ''}
						error={errors[field.name]}
						onChange={(value) => onChange(field.name, value)}
					/>
				))}
			</div>
		</div>
	)
}
