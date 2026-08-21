'use client'

import { Suspense, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Search, Loader2, FileText } from 'lucide-react'
import { ApplicationTimeline } from '@/components/recruitment/ApplicationTimeline'
import { getDomainByKey } from '@/data/recruitmentDomains'
import { Footer } from '@/components/sections/Footer'
import type { ApplicationStatus } from '@/data/recruitmentStatuses'

interface ApplicationView {
	applicationId: string
	primaryDomain: string
	status: ApplicationStatus
	statusHistory: { status: ApplicationStatus; at: string }[]
	task: Record<string, string>
	interview: { scheduledAt: string | null }
	createdAt: string
}

function TrackContent() {
	const searchParams = useSearchParams()
	const [applicationId, setApplicationId] = useState('')
	const [application, setApplication] = useState<ApplicationView | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const lookup = useCallback(async (id: string) => {
		const trimmed = id.trim()
		if (!trimmed) {
			setError('Please enter your Application ID.')
			return
		}

		setLoading(true)
		setError('')
		setApplication(null)

		try {
			const response = await fetch(`/api/recruitment/track?id=${encodeURIComponent(trimmed)}`)
			const result = await response.json()

			if (result.success) {
				setApplication(result.application)
			} else {
				setError(result.error ?? 'Could not find that application.')
			}
		} catch {
			setError('Network error. Please check your connection and try again.')
		} finally {
			setLoading(false)
		}
	}, [])

	useEffect(() => {
		const idFromUrl = searchParams.get('id')
		if (idFromUrl) {
			setApplicationId(idFromUrl)
			lookup(idFromUrl)
		}
	}, [searchParams, lookup])

	const domainLabel = application ? getDomainByKey(application.primaryDomain)?.label : ''

	return (
		<div className="mx-auto max-w-2xl">
			<motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
				<h1 className="text-4xl font-bold sm:text-5xl">Track Application</h1>
				<p className="mt-4 text-white/60">Enter the Application ID you received after submitting.</p>
			</motion.div>

			<div className="glass rounded-2xl p-6 sm:p-8">
				<form
					onSubmit={(e) => {
						e.preventDefault()
						lookup(applicationId)
					}}
					className="flex flex-col gap-3 sm:flex-row"
				>
					<input
						type="text"
						value={applicationId}
						onChange={(e) => setApplicationId(e.target.value)}
						placeholder="GDG26-WEB-0042"
						className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-white outline-none transition-colors placeholder:font-sans placeholder:text-white/30 focus:border-white/40 focus:bg-white/10"
					/>
					<button
						type="submit"
						disabled={loading}
						className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4285F4] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4285F4]/85 disabled:opacity-60"
					>
						{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
						Track
					</button>
				</form>

				{error && (
					<p className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">{error}</p>
				)}
			</div>

			{application && (
				<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 rounded-2xl p-6 sm:p-8">
					<div className="mb-8 border-b border-white/10 pb-6">
						<p className="text-xs uppercase tracking-wider text-white/40">Application</p>
						<h2 className="mt-1 font-mono text-2xl font-semibold text-white">{application.applicationId}</h2>
						<p className="mt-2 text-white/60">
							{domainLabel} · Applied{' '}
							{new Date(application.createdAt).toLocaleDateString('en-IN', {
								day: 'numeric',
								month: 'short',
								year: 'numeric',
							})}
						</p>
					</div>

					<h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white/40">Application Journey</h3>
					<ApplicationTimeline
						status={application.status}
						statusHistory={application.statusHistory}
						interviewScheduledAt={application.interview.scheduledAt}
					/>

					<div className="mt-8 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
						<FileText className="h-4 w-4 shrink-0 text-[#0F9D58]" />
						<p className="text-sm text-white/70">
							Recruitment Task · <span className="text-[#0F9D58]">Submitted</span>
						</p>
					</div>
				</motion.div>
			)}
		</div>
	)
}

export default function TrackPage() {
	return (
		<main className="relative min-h-screen overflow-hidden bg-black text-white">
			<div className="fixed inset-0 z-0 h-full w-full">
				<div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40" style={{ backgroundImage: "url('/1.gif')" }} />
				<div className="absolute inset-0 bg-black/50" />
			</div>

			<div className="fixed left-6 top-6 z-50">
				<Link
					href="/recruitment"
					className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/20"
				>
					<ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
					<span className="text-sm font-medium">Recruitment</span>
				</Link>
			</div>

			<div className="relative z-10 px-4 pb-20 pt-28">
				<Suspense fallback={<div className="flex justify-center pt-20"><Loader2 className="h-6 w-6 animate-spin text-white/40" /></div>}>
					<TrackContent />
				</Suspense>
			</div>

			<div className="relative z-10">
				<Footer />
			</div>
		</main>
	)
}
