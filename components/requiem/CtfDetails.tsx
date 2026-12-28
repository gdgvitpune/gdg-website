'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { ctf, type CtfRound } from '@/data/ctf'

// Days in India, wherever the visitor is
const dayOf = (ms: number) => Math.floor((ms + 5.5 * 3600_000) / 86_400_000)
const startOf = (day: string) => Date.parse(`${day}T00:00:00+05:30`)
const endOf = (day: string) => Date.parse(`${day}T23:59:59+05:30`)

/** Nobody can join any more once the first day is over. */
const registrationClosed = () => Date.now() > endOf(ctf.rounds[0].from)

/** 'IN 39 DAYS', 'TOMORROW', 'TODAY', 'LIVE NOW' or 'OVER' */
function roundStatus(round: CtfRound) {
	const now = Date.now()
	if (now > endOf(round.to)) return 'OVER'
	if (now > endOf(round.from)) return 'LIVE NOW'
	const days = dayOf(startOf(round.from)) - dayOf(now)
	if (days <= 0) return 'TODAY'
	return days === 1 ? 'TOMORROW' : `IN ${days} DAYS`
}

const never = () => () => {}

/** False while the page is built, true in the browser: the page may have been built weeks ago. */
const useInBrowser = () =>
	useSyncExternalStore(
		never,
		() => true,
		() => false,
	)

/** Leads to the contest's own website: to register before the contest, to play during it. */
function CtfSiteLink({ label }: { label: string }) {
	return (
		<a
			href={ctf.site}
			target="_blank"
			rel="noopener noreferrer"
			className="px !text-3xl"
		>
			{label}
		</a>
	)
}

/** The top of the /requiem page: the way to the contest, or the note that registration opens soon. */
export function CtfStatus({ className }: { className?: string }) {
	const closed = useInBrowser() && registrationClosed()

	return (
		<div className={className}>
			{(closed || !ctf.site) && (
				<p className="font-pixel text-3xl text-[#ee8a3c]">
					{closed ? 'Registration is closed' : 'Registration opens soon'}
				</p>
			)}
			{ctf.site && (
				<p className={closed ? 'mt-3' : undefined}>
					<CtfSiteLink label={closed ? 'Go to the contest' : 'Register now'} />
				</p>
			)}
		</div>
	)
}

/** Both rounds, side by side. */
export function CtfRounds({ className }: { className?: string }) {
	const inBrowser = useInBrowser()

	return (
		<div className={className}>
			<ol className="plate font-print grid sm:grid-cols-2">
				{ctf.rounds.map((round, index) => (
					<li
						key={round.name}
						className={`px-7 py-6 sm:px-10 ${index ? 'border-t-4 border-dotted border-white/25 sm:border-l-4 sm:border-t-0' : ''}`}
					>
						<p className="font-pixel flex flex-wrap justify-between gap-x-6 text-2xl">
							<span className="text-[#ffde59]">
								{round.name}, {round.where.toLowerCase()}
							</span>
							<span className="text-[#a9e7a0]">
								{inBrowser && roundStatus(round)}
							</span>
						</p>
						<h3 className="font-pixel mt-1 text-4xl leading-none sm:text-5xl">
							{round.dates}
						</h3>
						<p className="mt-3 leading-relaxed text-white/85">{round.what}</p>
					</li>
				))}
			</ol>
			{!ctf.datesFinal && (
				<p className="font-print mt-3 text-white/75">The dates are still tentative.</p>
			)}
		</div>
	)
}

/** The end of the /requiem page: the way to the contest's website, or where to hear about it. */
export function CtfRegister() {
	const closed = useInBrowser() && registrationClosed()

	return (
		<section id="register" className="mt-20 scroll-mt-6">
			<h2 className="font-pixel text-5xl sm:text-7xl">
				{closed
					? 'Registration is closed'
					: ctf.site
						? 'Register your team'
						: 'Registration opens soon'}
			</h2>
			<p className="font-print mt-4 max-w-xl text-lg leading-relaxed text-white/85">
				{closed ? (
					<>
						The teams are playing. Follow <Instagram /> to see who makes it.
					</>
				) : ctf.site ? (
					'The contest has its own website. You register there with your team, and you play there too.'
				) : (
					<>
						The link will be right here. We tell you when it opens in the{' '}
						<Link href="/newsletter#newsletter" className="font-bold underline">
							newsletter
						</Link>{' '}
						and on Instagram, <Instagram />. The other details, like the team size
						and the venue, go up on this page once they are final.
					</>
				)}
			</p>
			{ctf.site && (
				<p className="mt-7">
					<CtfSiteLink label={closed ? 'Go to the contest' : 'Register now'} />
				</p>
			)}
		</section>
	)
}

const Instagram = () => (
	<a
		href="https://www.instagram.com/gdg.vitpune/"
		className="font-bold underline"
	>
		@gdg.vitpune
	</a>
)
