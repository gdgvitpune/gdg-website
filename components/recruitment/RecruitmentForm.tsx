'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getDomainByKey } from '@/data/recruitmentDomains'
import { basicInfoSchema, buildDynamicSchema } from '@/app/lib/recruitmentSchema'
import { BasicInfoStep } from './steps/BasicInfoStep'
import { DomainSelectionStep } from './steps/DomainSelectionStep'
import { PreviousWorkStep } from './steps/PreviousWorkStep'
import { TaskStep } from './steps/TaskStep'
import { ReviewStep } from './steps/ReviewStep'
import { SuccessScreen } from './SuccessScreen'

const DRAFT_KEY = 'recruitment_draft'
const STEPS = ['Basic Info', 'Domain', 'Previous Work', 'Task', 'Review'] as const

interface FormState {
	basicInfo: Record<string, string>
	primaryDomain: string
	secondaryDomain: string
	domainData: Record<string, string>
	task: Record<string, string>
}

const EMPTY_STATE: FormState = {
	basicInfo: {},
	primaryDomain: '',
	secondaryDomain: '',
	domainData: {},
	task: {},
}

export function RecruitmentForm() {
	const [step, setStep] = useState(0)
	const [form, setForm] = useState<FormState>(EMPTY_STATE)
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [submitting, setSubmitting] = useState(false)
	const [submitError, setSubmitError] = useState('')
	const [applicationId, setApplicationId] = useState('')
	const [draftLoaded, setDraftLoaded] = useState(false)

	useEffect(() => {
		try {
			const saved = localStorage.getItem(DRAFT_KEY)
			if (saved) setForm({ ...EMPTY_STATE, ...JSON.parse(saved) })
		} catch {
			// corrupt draft — start fresh
		}
		setDraftLoaded(true)
	}, [])

	useEffect(() => {
		if (!draftLoaded) return
		localStorage.setItem(DRAFT_KEY, JSON.stringify(form))
	}, [form, draftLoaded])

	const domain = form.primaryDomain ? getDomainByKey(form.primaryDomain) : undefined

	const setSection = useCallback(
		(section: 'basicInfo' | 'domainData' | 'task', name: string, value: string) => {
			setForm((prev) => ({ ...prev, [section]: { ...prev[section], [name]: value } }))
			setErrors((prev) => {
				if (!prev[name]) return prev
				const next = { ...prev }
				delete next[name]
				return next
			})
		},
		[]
	)

	function validateStep(): boolean {
		const nextErrors: Record<string, string> = {}

		if (step === 0) {
			const result = basicInfoSchema.safeParse(form.basicInfo)
			if (!result.success) {
				for (const issue of result.error.issues) {
					nextErrors[String(issue.path[0])] = issue.message
				}
			}
		}

		if (step === 1 && !form.primaryDomain) {
			nextErrors.primaryDomain = 'Please select a primary domain'
		}

		if (step === 2 && domain) {
			const result = buildDynamicSchema(domain.previousWorkFields).safeParse(form.domainData)
			if (!result.success) {
				for (const issue of result.error.issues) {
					nextErrors[String(issue.path[0])] = issue.message
				}
			}
		}

		if (step === 3 && domain) {
			const result = buildDynamicSchema(domain.task.submissionFields).safeParse(form.task)
			if (!result.success) {
				for (const issue of result.error.issues) {
					nextErrors[String(issue.path[0])] = issue.message
				}
			}
		}

		setErrors(nextErrors)
		return Object.keys(nextErrors).length === 0
	}

	function goNext() {
		if (!validateStep()) return
		setStep((s) => Math.min(s + 1, STEPS.length - 1))
	}

	function goBack() {
		setErrors({})
		setStep((s) => Math.max(s - 1, 0))
	}

	async function handleSubmit() {
		setSubmitting(true)
		setSubmitError('')

		try {
			const response = await fetch('/api/recruitment/apply', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					basicInfo: form.basicInfo,
					primaryDomain: form.primaryDomain,
					secondaryDomain: form.secondaryDomain || null,
					domainData: form.domainData,
					task: form.task,
				}),
			})

			const result = await response.json()

			if (result.success) {
				localStorage.removeItem(DRAFT_KEY)
				setApplicationId(result.applicationId)
			} else {
				setSubmitError(result.error ?? 'Something went wrong. Please try again.')
			}
		} catch {
			setSubmitError('Network error. Please check your connection and try again.')
		} finally {
			setSubmitting(false)
		}
	}

	if (applicationId && domain) {
		return <SuccessScreen applicationId={applicationId} domainLabel={domain.label} />
	}

	return (
		<div className="glass rounded-2xl p-6 sm:p-8">
			<div className="mb-8 flex flex-wrap items-center gap-2">
				{STEPS.map((label, index) => (
					<div key={label} className="flex items-center gap-2">
						<div
							className={cn(
								'flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors',
								index < step && 'bg-[#0F9D58] text-white',
								index === step && 'bg-[#4285F4] text-white',
								index > step && 'bg-white/10 text-white/40'
							)}
						>
							{index + 1}
						</div>
						<span className={cn('hidden text-xs sm:block', index === step ? 'text-white' : 'text-white/40')}>
							{label}
						</span>
						{index < STEPS.length - 1 && <div className="h-px w-4 bg-white/15 sm:w-6" />}
					</div>
				))}
			</div>

			<AnimatePresence mode="wait">
				<motion.div
					key={step}
					initial={{ opacity: 0, x: 12 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: -12 }}
					transition={{ duration: 0.2 }}
				>
					{step === 0 && (
						<BasicInfoStep
							values={form.basicInfo}
							errors={errors}
							onChange={(name, value) => setSection('basicInfo', name, value)}
						/>
					)}

					{step === 1 && (
						<DomainSelectionStep
							primaryDomain={form.primaryDomain}
							secondaryDomain={form.secondaryDomain}
							errors={errors}
							onSelectPrimary={(key) =>
								setForm((prev) => ({
									...prev,
									primaryDomain: key,
									secondaryDomain: prev.secondaryDomain === key ? '' : prev.secondaryDomain,
									// domain-specific answers belong to the old domain's fields
									domainData: prev.primaryDomain === key ? prev.domainData : {},
									task: prev.primaryDomain === key ? prev.task : {},
								}))
							}
							onSelectSecondary={(key) => setForm((prev) => ({ ...prev, secondaryDomain: key }))}
						/>
					)}

					{step === 2 && domain && (
						<PreviousWorkStep
							domain={domain}
							values={form.domainData}
							errors={errors}
							onChange={(name, value) => setSection('domainData', name, value)}
						/>
					)}

					{step === 3 && domain && (
						<TaskStep
							domain={domain}
							values={form.task}
							errors={errors}
							onChange={(name, value) => setSection('task', name, value)}
						/>
					)}

					{step === 4 && domain && (
						<ReviewStep
							domain={domain}
							basicInfo={form.basicInfo}
							secondaryDomain={form.secondaryDomain}
							domainData={form.domainData}
							task={form.task}
						/>
					)}
				</motion.div>
			</AnimatePresence>

			{submitError && (
				<p className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
					{submitError}
				</p>
			)}

			<div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
				<button
					type="button"
					onClick={goBack}
					disabled={step === 0}
					className="flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
				>
					<ArrowLeft className="h-4 w-4" />
					Back
				</button>

				{step < STEPS.length - 1 ? (
					<button
						type="button"
						onClick={goNext}
						className="flex items-center gap-2 rounded-xl bg-[#4285F4] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4285F4]/85"
					>
						Next
						<ArrowRight className="h-4 w-4" />
					</button>
				) : (
					<button
						type="button"
						onClick={handleSubmit}
						disabled={submitting}
						className="flex items-center gap-2 rounded-xl bg-[#0F9D58] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F9D58]/85 disabled:opacity-60"
					>
						{submitting && <Loader2 className="h-4 w-4 animate-spin" />}
						{submitting ? 'Submitting...' : 'Submit Application'}
					</button>
				)}
			</div>
		</div>
	)
}
