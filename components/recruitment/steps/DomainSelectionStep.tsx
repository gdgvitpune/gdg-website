'use client'

import { cn } from '@/lib/utils'
import { TECHNICAL_DOMAINS, NON_TECHNICAL_DOMAINS, type DomainConfig } from '@/data/recruitmentDomains'

interface DomainSelectionStepProps {
	primaryDomain: string
	secondaryDomain: string
	errors: Record<string, string>
	onSelectPrimary: (key: string) => void
	onSelectSecondary: (key: string) => void
}

function DomainGrid({
	title,
	accent,
	domains,
	selected,
	disabledKey,
	onSelect,
}: {
	title: string
	accent: string
	domains: DomainConfig[]
	selected: string
	disabledKey?: string
	onSelect: (key: string) => void
}) {
	return (
		<div className="flex flex-col gap-3">
			<h4 className="text-sm font-semibold uppercase tracking-wider" style={{ color: accent }}>
				{title}
			</h4>
			<div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
				{domains.map((domain) => {
					const isDisabled = domain.key === disabledKey
					const isSelected = domain.key === selected
					return (
						<button
							key={domain.key}
							type="button"
							disabled={isDisabled}
							onClick={() => onSelect(domain.key)}
							className={cn(
								'rounded-xl border px-4 py-3 text-left text-sm transition-all',
								isSelected
									? 'border-white/60 bg-white/15 text-white'
									: 'border-white/15 bg-white/5 text-white/70 hover:bg-white/10',
								isDisabled && 'cursor-not-allowed opacity-30 hover:bg-white/5'
							)}
						>
							{domain.label}
						</button>
					)
				})}
			</div>
		</div>
	)
}

export function DomainSelectionStep({
	primaryDomain,
	secondaryDomain,
	errors,
	onSelectPrimary,
	onSelectSecondary,
}: DomainSelectionStepProps) {
	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-col gap-5">
				<div>
					<h3 className="text-lg font-semibold text-white">
						Primary Domain <span className="text-red-400">*</span>
					</h3>
					<p className="text-sm text-white/50">
						This determines the portfolio questions and recruitment task you&apos;ll get.
					</p>
				</div>
				<DomainGrid
					title="Technical"
					accent="#4285F4"
					domains={TECHNICAL_DOMAINS}
					selected={primaryDomain}
					onSelect={onSelectPrimary}
				/>
				<DomainGrid
					title="Non-Technical"
					accent="#0F9D58"
					domains={NON_TECHNICAL_DOMAINS}
					selected={primaryDomain}
					onSelect={onSelectPrimary}
				/>
				{errors.primaryDomain && <p className="text-xs text-red-400">{errors.primaryDomain}</p>}
			</div>

			<div className="flex flex-col gap-5 border-t border-white/10 pt-8">
				<div className="flex items-center justify-between gap-4">
					<div>
						<h3 className="text-lg font-semibold text-white">Secondary Domain</h3>
						<p className="text-sm text-white/50">Optional — tells us your second area of interest.</p>
					</div>
					{secondaryDomain && (
						<button
							type="button"
							onClick={() => onSelectSecondary('')}
							className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/60 transition-colors hover:bg-white/10"
						>
							Clear
						</button>
					)}
				</div>
				<DomainGrid
					title="Technical"
					accent="#4285F4"
					domains={TECHNICAL_DOMAINS}
					selected={secondaryDomain}
					disabledKey={primaryDomain}
					onSelect={onSelectSecondary}
				/>
				<DomainGrid
					title="Non-Technical"
					accent="#0F9D58"
					domains={NON_TECHNICAL_DOMAINS}
					selected={secondaryDomain}
					disabledKey={primaryDomain}
					onSelect={onSelectSecondary}
				/>
			</div>
		</div>
	)
}
