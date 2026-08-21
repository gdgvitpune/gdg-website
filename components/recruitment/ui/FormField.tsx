'use client'

import { cn } from '@/lib/utils'
import type { FieldConfig } from '@/data/recruitmentDomains'

const inputClasses =
	'w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-white/40 focus:bg-white/10'

interface FormFieldProps {
	field: FieldConfig
	value: string
	error?: string
	onChange: (value: string) => void
}

export function FormField({ field, value, error, onChange }: FormFieldProps) {
	const id = `field-${field.name}`

	return (
		<div className="flex flex-col gap-2">
			<label htmlFor={id} className="text-sm font-medium text-white/80">
				{field.label}
				{field.required && <span className="ml-1 text-red-400">*</span>}
			</label>

			{field.type === 'textarea' && (
				<textarea
					id={id}
					rows={4}
					className={cn(inputClasses, 'resize-y', error && 'border-red-400/60')}
					placeholder={field.placeholder}
					value={value}
					onChange={(e) => onChange(e.target.value)}
				/>
			)}

			{field.type === 'select' && (
				<select
					id={id}
					className={cn(inputClasses, '[&>option]:bg-neutral-900', error && 'border-red-400/60')}
					value={value}
					onChange={(e) => onChange(e.target.value)}
				>
					<option value="">Select an option</option>
					{field.options?.map((option) => (
						<option key={option} value={option}>
							{option}
						</option>
					))}
				</select>
			)}

			{field.type === 'radio' && (
				<div className="flex flex-wrap gap-3">
					{field.options?.map((option) => (
						<button
							key={option}
							type="button"
							onClick={() => onChange(option)}
							className={cn(
								'rounded-xl border px-5 py-2.5 text-sm transition-all',
								value === option
									? 'border-[#4285F4] bg-[#4285F4]/20 text-white'
									: 'border-white/15 bg-white/5 text-white/70 hover:bg-white/10'
							)}
						>
							{option}
						</button>
					))}
				</div>
			)}

			{(field.type === 'text' || field.type === 'url') && (
				<input
					id={id}
					type={field.type === 'url' ? 'url' : 'text'}
					className={cn(inputClasses, error && 'border-red-400/60')}
					placeholder={field.placeholder ?? (field.type === 'url' ? 'https://' : undefined)}
					value={value}
					onChange={(e) => onChange(e.target.value)}
				/>
			)}

			{field.helperText && !error && <p className="text-xs text-white/40">{field.helperText}</p>}
			{error && <p className="text-xs text-red-400">{error}</p>}
		</div>
	)
}

export { inputClasses }
