'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, Copy, ArrowRight } from 'lucide-react'

interface SuccessScreenProps {
	applicationId: string
	domainLabel: string
}

export function SuccessScreen({ applicationId, domainLabel }: SuccessScreenProps) {
	const [copied, setCopied] = useState(false)

	async function copyId() {
		await navigator.clipboard.writeText(applicationId)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	return (
		<motion.div
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			className="glass flex flex-col items-center gap-6 rounded-2xl p-8 text-center sm:p-12"
		>
			<div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F9D58]/20">
				<Check className="h-8 w-8 text-[#0F9D58]" />
			</div>

			<div>
				<h2 className="text-2xl font-bold text-white sm:text-3xl">Application Submitted</h2>
				<p className="mt-2 text-white/60">
					Your application for <span className="text-white">{domainLabel}</span> has been received.
				</p>
			</div>

			<div className="w-full max-w-md rounded-xl border border-white/15 bg-white/5 p-5">
				<p className="text-xs uppercase tracking-wider text-white/40">Your Application ID</p>
				<div className="mt-3 flex items-center justify-center gap-3">
					<code className="font-mono text-xl font-semibold text-white sm:text-2xl">{applicationId}</code>
					<button
						type="button"
						onClick={copyId}
						className="rounded-lg border border-white/15 p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
						aria-label="Copy application ID"
					>
						{copied ? <Check className="h-4 w-4 text-[#0F9D58]" /> : <Copy className="h-4 w-4" />}
					</button>
				</div>
				<p className="mt-3 text-xs text-white/50">
					Save this ID — you&apos;ll need it to track your application status.
				</p>
			</div>

			<Link
				href={`/recruitment/track?id=${encodeURIComponent(applicationId)}`}
				className="flex items-center gap-2 rounded-xl bg-[#4285F4] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4285F4]/85"
			>
				Track Application
				<ArrowRight className="h-4 w-4" />
			</Link>
		</motion.div>
	)
}
