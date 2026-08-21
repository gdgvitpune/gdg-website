'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Search } from 'lucide-react'
import { RecruitmentForm } from '@/components/recruitment/RecruitmentForm'
import { Footer } from '@/components/sections/Footer'

export default function RecruitmentPage() {
	return (
		<main className="relative min-h-screen overflow-hidden bg-black text-white">
			<div className="fixed inset-0 z-0 h-full w-full">
				<div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40" style={{ backgroundImage: "url('/1.gif')" }} />
				<div className="absolute inset-0 bg-black/50" />
			</div>

			<div className="fixed left-6 top-6 z-50">
				<Link
					href="/"
					className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/20"
				>
					<ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
					<span className="text-sm font-medium">Back to Home</span>
				</Link>
			</div>

			<div className="relative z-10 px-4 pb-20 pt-28">
				<div className="mx-auto max-w-4xl">
					<motion.div
						className="mb-12 text-center"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
					>
						<h1 className="text-4xl font-bold sm:text-5xl">Recruitment Hub</h1>
						<p className="mx-auto mt-4 max-w-2xl text-white/60">
							Apply to join GDG VIT Pune. Pick your domain, show us your work, and complete a short
							domain-specific task. You&apos;ll get an Application ID to track your progress.
						</p>
						<Link
							href="/recruitment/track"
							className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10"
						>
							<Search className="h-4 w-4" />
							Already applied? Track your application
						</Link>
					</motion.div>

					<motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
						<RecruitmentForm />
					</motion.div>
				</div>
			</div>

			<div className="relative z-10">
				<Footer />
			</div>
		</main>
	)
}
