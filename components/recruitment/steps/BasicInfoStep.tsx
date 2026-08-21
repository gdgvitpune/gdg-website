'use client'

import { FormField } from '../ui/FormField'
import type { FieldConfig } from '@/data/recruitmentDomains'

const BASIC_INFO_FIELDS: FieldConfig[] = [
	{ name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Your full name' },
	{ name: 'collegeEmail', label: 'College Email', type: 'text', required: true, placeholder: 'you@vit.edu' },
	{ name: 'phone', label: 'Phone Number', type: 'text', required: true, placeholder: '9876543210' },
	{ name: 'year', label: 'Year', type: 'select', required: true, options: ['1st', '2nd', '3rd', '4th'] },
	{ name: 'branch', label: 'Branch', type: 'text', required: true, placeholder: 'Computer Engineering' },
	{ name: 'github', label: 'GitHub', type: 'url', required: false },
	{ name: 'linkedin', label: 'LinkedIn', type: 'url', required: false },
	{ name: 'portfolio', label: 'Portfolio / Personal Website', type: 'url', required: false },
]

interface BasicInfoStepProps {
	values: Record<string, string>
	errors: Record<string, string>
	onChange: (name: string, value: string) => void
}

export function BasicInfoStep({ values, errors, onChange }: BasicInfoStepProps) {
	return (
		<div className="grid gap-5 sm:grid-cols-2">
			{BASIC_INFO_FIELDS.map((field) => (
				<div key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
					<FormField
						field={field}
						value={values[field.name] ?? ''}
						error={errors[field.name]}
						onChange={(value) => onChange(field.name, value)}
					/>
				</div>
			))}
		</div>
	)
}

export { BASIC_INFO_FIELDS }
