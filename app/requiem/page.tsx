import type { Metadata } from 'next'
import { Jersey_10, Open_Sans, Press_Start_2P } from 'next/font/google'
import Link from 'next/link'
import { CtfRegister, CtfRounds, CtfStatus } from '@/components/requiem/CtfDetails'
import { CtfScene } from '@/components/requiem/CtfScene'
import { Paper } from '@/components/requiem/pixel'
import { ctf } from '@/data/ctf'
import './requiem.css'

const jersey = Jersey_10({ variable: '--font-pixel-face', weight: '400', subsets: ['latin'] })
const openSans = Open_Sans({ variable: '--font-open-sans', subsets: ['latin'] })
const pressStart = Press_Start_2P({
	variable: '--font-press-start',
	weight: '400',
	subsets: ['latin'],
})

const SITE_URL = 'https://www.gdgvitpune.com'
const PAGE_URL = `${SITE_URL}/requiem`
const SHARE_IMAGE = `${SITE_URL}/requiem-share.jpg`

const [round1, round2] = ctf.rounds

const description = `National-level Capture the Flag (CTF) by GDG VIT Pune. Round 1 online, ${round1.dates} 2027. Final for the top 20 teams, ${round2.dates}. Web, crypto, forensics and more.`

export const metadata: Metadata = {
	title: ctf.title,
	description,
	alternates: { canonical: PAGE_URL },
	openGraph: {
		title: `${ctf.title} | GDG VIT Pune`,
		description,
		url: PAGE_URL,
		type: 'website',
		siteName: 'GDG VIT Pune',
		images: [SHARE_IMAGE],
	},
	twitter: {
		card: 'summary_large_image',
		title: `${ctf.title} | GDG VIT Pune`,
		description,
		images: [SHARE_IMAGE],
	},
}

const STEPS = [
	{
		title: 'Get your team',
		text: `${ctf.teamSize ? `${ctf.teamSize}. ` : ''}Find people you like solving things with. Round 1 is online, so your team can play from anywhere in India.`,
	},
	{
		title: 'Play online',
		text: `${round1.dates}, 24 hours. Every challenge has its own points, and a live leaderboard shows where your team stands.`,
	},
	{
		title: 'Meet the best 20',
		text: `The top 20 teams come to round 2, ${round2.dates}${ctf.venue ? `, at ${ctf.venue}` : ''}. Same idea, same 24 hours, but now you can see the people who are ahead of you.`,
	},
]

const STEP_COLORS = ['px-blue', 'px-red', 'px-green']

/** Google lists an event only when it knows the place, so this waits for ctf.venue. */
const eventJsonLd = ctf.venue && {
	'@context': 'https://schema.org',
	'@type': 'Event',
	name: `${ctf.title}, the final`,
	description: ctf.about,
	image: SHARE_IMAGE,
	startDate: round2.from,
	endDate: round2.to,
	eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
	location: {
		'@type': 'Place',
		name: ctf.venue,
		address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
	},
	organizer: { '@type': 'Organization', name: 'GDG VIT Pune', url: SITE_URL },
}

export default function RequiemPage() {
	return (
		<main
			className={`${jersey.variable} ${openSans.variable} ${pressStart.variable} relative min-h-screen overflow-hidden bg-black text-white`}
		>
			{/* the same background as on the newsletter page */}
			<div
				className="fixed inset-0 bg-cover bg-center opacity-60"
				style={{ backgroundImage: "url('/1.gif')", imageRendering: 'pixelated' }}
			/>
			{eventJsonLd && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
				/>
			)}
			<div className="absolute top-5 left-4 z-20 sm:left-6">
				<Link href="/" className="px px-metal !text-xl">
					&lt; Home
				</Link>
			</div>

			<div className="relative z-10 mx-auto max-w-5xl px-4 pt-24 pb-16">
				<h1 className="font-pixel mb-10 text-balance text-6xl sm:text-8xl">{ctf.title}</h1>
				<div className="grid items-center gap-10 md:grid-cols-[1fr_440px]">
					<div className="font-print">
						<p className="text-lg leading-relaxed text-white/85">{ctf.about}</p>
						<CtfStatus className="mt-7" />
					</div>
					<CtfScene />
				</div>
				<CtfRounds className="mt-12" />

				<div className="mt-16">
					<Paper className="p-6 sm:p-10">
						<h2 className="font-pixel text-4xl sm:text-5xl">How it works</h2>
						<ol className="mt-6">
							{STEPS.map((step, index) => (
								<li
									key={step.title}
									className="grid gap-2 border-b-2 border-dotted border-black/30 py-5 sm:grid-cols-[260px_1fr] sm:items-center"
								>
									<h3>
										<span className={`px ${STEP_COLORS[index]}`}>
											{index + 1}. {step.title}
										</span>
									</h3>
									<p className="leading-relaxed">{step.text}</p>
								</li>
							))}
						</ol>
						<h2 className="font-pixel mt-10 text-4xl">What will you break into?</h2>
						<dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
							{ctf.topics.map((topic) => (
								<div
									key={topic.name}
									className="border-b-2 border-dotted border-black/30 py-3"
								>
									<dt className="font-pixel text-2xl">{topic.name}</dt>
									<dd className="leading-relaxed">{topic.text}</dd>
								</div>
							))}
						</dl>
						<h2 className="font-pixel mt-10 text-4xl">What is a flag?</h2>
						<p className="mt-2 max-w-2xl leading-relaxed">
							A short secret text hidden inside a challenge. You know it when you
							see it, because it looks something like this:
						</p>
						<p className="font-pixel mt-3 inline-block bg-[#111] px-4 py-2 text-2xl text-[#a9e7a0] sm:text-3xl">
							GDG{'{'}you_found_me{'}'}
						</p>
						<p className="mt-3 max-w-2xl leading-relaxed">
							Send it in and your team gets the points. This one is only an
							example, so it is worth nothing. Nice try.
						</p>
					</Paper>
				</div>

				<CtfRegister />

				<footer className="font-print mt-24 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t-2 border-dotted border-white/30 pt-6 text-white/75">
					<p>GDG VIT Pune</p>
					<p className="flex flex-wrap gap-x-6 gap-y-2">
						<Link href="/newsletter" className="underline">
							Newsletter
						</Link>
						<a href="https://www.instagram.com/gdg.vitpune/" className="underline">
							Instagram
						</a>
						<a href="mailto:gdg@vit.edu" className="underline">
							gdg@vit.edu
						</a>
					</p>
				</footer>
			</div>
		</main>
	)
}
