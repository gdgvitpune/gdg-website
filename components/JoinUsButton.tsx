'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

const RED = '#DB4437'

export default function JoinUsButton() {
	const [isHovered, setIsHovered] = useState(false)
	const reduceMotion = useReducedMotion()

	// The hand pivots at the wrist and waves, then rests before waving again.
	const wave = reduceMotion
		? {}
		: {
				rotate: [0, 16, -8, 16, -6, 12, 0, 0, 0, 0],
				transition: {
					duration: 2.6,
					times: [0, 0.07, 0.14, 0.21, 0.28, 0.35, 0.42, 0.6, 0.8, 1],
					repeat: Infinity,
					ease: 'easeInOut' as const,
				},
			}

	return (
		<Link href="/recruitment" aria-label="Apply to join GDG VIT Pune">
			<motion.div
				className="relative"
				onHoverStart={() => setIsHovered(true)}
				onHoverEnd={() => setIsHovered(false)}
			>
				{/* Pulsing ring — draws the eye without moving the button itself */}
				{!reduceMotion && (
					<motion.span
						aria-hidden
						className="pointer-events-none absolute inset-0 rounded-sm"
						animate={{ boxShadow: [`0 0 0 0px ${RED}66`, `0 0 0 10px ${RED}00`] }}
						transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
					/>
				)}

				<motion.button
					className="relative flex items-center gap-1.5 overflow-hidden border-2 px-2.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-200 sm:gap-2.5 sm:px-4 sm:text-sm"
					style={{ borderColor: RED, backgroundColor: isHovered ? RED : `${RED}1A` }}
					whileHover={{ y: -2 }}
					whileTap={{ y: 0 }}
				>
					<motion.span className="relative z-10 text-sm leading-none sm:text-base" style={{ originX: 0.7, originY: 0.7 }} animate={wave}>
						👋
					</motion.span>

					<span className="relative z-10 whitespace-nowrap" style={{ color: isHovered ? '#ffffff' : '#fca5a5' }}>
						{isHovered ? 'Apply Now!' : 'Join Us'}
					</span>

					<div className="absolute right-0 top-0 z-0 h-2 w-2" style={{ backgroundColor: `${RED}66` }} />
					<div className="absolute bottom-0 left-0 z-0 h-2 w-2" style={{ backgroundColor: `${RED}66` }} />
				</motion.button>
			</motion.div>
		</Link>
	)
}
