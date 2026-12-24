'use client'

import { useEffect, useRef, useState } from 'react'
import { Monitor } from '@/components/requiem/pixel'
import { ctf } from '@/data/ctf'

const COLORS: Record<string, string> = {
	k: '#10160f', // outline
	w: '#ffffff',
	s: '#b9c4cc', // shade on white
	// the lamps and boots of the astronaut
	b: '#4285F4',
	r: '#EA4335',
	y: '#FBBC04',
	o: '#f4641e',
	// the green cockpit screen, from light to dark
	g: '#cfe3cd',
	j: '#8fb891',
	h: '#5b7f61',
	n: '#24382a',
	// the flag, from light to dark
	c: '#ffa961',
	a: '#ee8a3c',
	e: '#b4531f',
}

/**
 * Pixel art written as text: one letter is one pixel. All pixels of one colour become
 * one path, so a whole drawing is only a handful of elements.
 */
function Pixels({ rows }: { rows: string[] }) {
	const paths: Record<string, string> = {}
	rows.forEach((row, y) => {
		for (const run of row.matchAll(/([a-z])\1*/g)) {
			const fill = COLORS[run[1]]
			const width = run[0].length
			paths[fill] = `${paths[fill] ?? ''}M${run.index} ${y}h${width}v1h-${width}z`
		}
	})
	return Object.entries(paths).map(([fill, d]) => (
		<path key={fill} fill={fill} d={d} />
	))
}

const WIDTH = 160
const HEIGHT = 96

/** A planet that is one big circuit board. */
const PLANET = (() => {
	const rows = 26
	const top = (x: number) => Math.round((((x - 80) / 80) ** 2) * 17)
	const cells: string[][] = Array.from({ length: rows }, (_, y) =>
		Array.from({ length: WIDTH }, (_, x) => {
			const depth = y - top(x)
			if (depth < 0) return '.'
			if (depth === 0) return 'g'
			if (depth < 3) return 'h'
			return depth < 6 && (x + y) % 2 ? 'h' : 'n'
		}),
	)
	// the lines on the board: start, then how far right, down, right
	for (const [x, y, right, down, more] of [
		[6, 21, 14, 3, 10],
		[24, 13, 18, 5, 12],
		[52, 9, 10, 8, 16],
		[70, 13, 22, 4, 8],
		[96, 8, 12, 9, 14],
		[118, 12, 10, 6, 14],
		[40, 21, 30, 2, 20],
		[104, 22, 34, 1, 12],
	]) {
		const put = (px: number, py: number, letter: string) => {
			if (cells[py]?.[px] === 'n' || cells[py]?.[px] === 'h') cells[py][px] = letter
		}
		for (let i = 0; i <= right; i++) put(x + i, y, 'j')
		for (let i = 0; i <= down; i++) put(x + right, y + i, 'j')
		for (let i = 0; i <= more; i++) put(x + right + i, y + down, 'j')
		for (const [px, py] of [[x, y], [x + right + more, y + down]])
			for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put(px + dx, py + dy, 'g')
	}
	return cells.map((row) => row.join(''))
})()

const LETTERS = [
	['..xx', '.xx.', '.xx.', 'xx..', '.xx.', '.xx.', '..xx'],
	['.xxxx', 'xx...', 'xx...', 'xx...', 'xx...', 'xx...', '.xxxx'],
	['xxxxxx', '..xx..', '..xx..', '..xx..', '..xx..', '..xx..', '..xx..'],
	['xxxxx', 'xx...', 'xx...', 'xxxx.', 'xx...', 'xx...', 'xx...'],
	['xx..', '.xx.', '.xx.', '..xx', '.xx.', '.xx.', 'xx..'],
]

const FLAG_WIDTH = 66
const FLAG_HEIGHT = 34
const WAVE = 3
const FRAMES = 6

/** The flag, once for every step of the wave: each column moves up and down a little later. */
const FLAG = (() => {
	const cloth = Array.from({ length: FLAG_HEIGHT }, () => Array(FLAG_WIDTH).fill('a'))
	let at = 5
	for (const letter of LETTERS) {
		letter.forEach((row, y) =>
			[...row].forEach((pixel, x) => {
				if (pixel !== 'x') return
				// every pixel of the letter is two high and two wide, except the braces
				for (const dy of [0, 1]) for (const dx of [0, 1]) cloth[10 + y * 2 + dy][at + x * 2 + dx] = 'k'
			}),
		)
		at += letter[0].length * 2 + 2
	}
	return Array.from({ length: FRAMES }, (_, frame) => {
		const rows = Array.from({ length: FLAG_HEIGHT + WAVE * 2 }, () =>
			Array(FLAG_WIDTH).fill('.'),
		)
		for (let x = 0; x < FLAG_WIDTH; x++) {
			const angle = (x / FLAG_WIDTH) * 7.5 - (frame / FRAMES) * Math.PI * 2
			const lift = Math.round(Math.min(WAVE, x / 9) * Math.sin(angle))
			const light = Math.cos(angle) * Math.min(1, x / 14)
			for (let y = 0; y < FLAG_HEIGHT; y++) {
				const pixel = cloth[y][x]
				rows[y + WAVE + lift][x] =
					pixel === 'k' ? 'k' : light < -0.55 ? 'e' : light > 0.8 ? 'c' : 'a'
			}
		}
		return rows.map((row) => row.join(''))
	})
})()

const ASTRONAUT = [
	'...wwwwwww...',
	'..wwwwwwwww..',
	'..wkkkkkkkw..',
	'.swkbbkkkkws.',
	'.swkbkkkkkws.',
	'..wkkkkkkkw..',
	'..swwwwwwws..',
	'...sssssss...',
	'.wwwwwwwwwww.',
	'wwswwbrywwsww',
	'wwswwwwwwwsww',
	'oo.wwwwwww.oo',
	'...sssssss...',
	'...www.www...',
	'...www.www...',
	'..oooo.oooo..',
]

const RIVAL = ASTRONAUT.map((row) =>
	row.replace(/[a-z]/g, (pixel) => ({ w: 'h', s: 'n', k: 'k', b: 'g' })[pixel] ?? 'h'),
)

// 0 and 1, always in the same order, so the server and the browser draw the same rain
const RAIN = Array.from({ length: 13 }, (_, column) => ({
	bits: Array.from({ length: 16 }, (_, i) => ((column * 7 + i * i + (i >> 1)) % 3 ? 1 : 0)).join('\n'),
	seconds: 7 + ((column * 5) % 8),
}))

/** The cockpit screen with the flag on it. It stands still while nobody can see it. */
export function CtfScene() {
	const ref = useRef<HTMLDivElement>(null)
	const [live, setLive] = useState(false)

	useEffect(() => {
		if (!ref.current) return
		const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
			rootMargin: '100px',
		})
		observer.observe(ref.current)
		return () => observer.disconnect()
	}, [])

	return (
		<div ref={ref} data-live={live} className="ctf-scene">
			<Monitor className="overflow-hidden">
				<div aria-hidden="true" className="absolute inset-0 flex justify-between px-3">
					{RAIN.map(({ bits, seconds }, index) => (
						<div
							key={index}
							className="ctf-rain font-cockpit"
							style={{ animationDuration: `${seconds}s` }}
						>
							{`${bits}\n${bits}\n`}
						</div>
					))}
				</div>

				<p className="font-cockpit relative px-4 pt-5 text-[8px] leading-loose sm:px-6 sm:text-[10px]">
					ROOT@GDG-SHIP:~$ FIND FLAG
				</p>

				<svg
					role="img"
					aria-label="Two astronauts race to a flag on a planet made of circuits"
					viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
					shapeRendering="crispEdges"
					className="relative block w-full"
				>
					<g transform={`translate(0 ${HEIGHT - PLANET.length})`}>
						<Pixels rows={PLANET} />
					</g>
					{/* the pole */}
					<path fill="#8d929d" d="M52 6h2v66h-2z" />
					<path fill="#e4e6eb" d="M51 4h4v3h-4z" />
					<svg x="54" y="5" width={FLAG_WIDTH} height={FLAG_HEIGHT + WAVE * 2} overflow="hidden">
						<g className="ctf-flag">
							{FLAG.map((rows, frame) => (
								<g key={frame} transform={`translate(${frame * FLAG_WIDTH} 0)`}>
									<Pixels rows={rows} />
								</g>
							))}
						</g>
					</svg>
					<g transform="translate(22 52)">
						<g className="ctf-jump">
							<Pixels rows={ASTRONAUT} />
						</g>
					</g>
					<g transform="translate(112 56)">
						<g className="ctf-jump ctf-late">
							<Pixels rows={RIVAL} />
						</g>
					</g>
				</svg>

				<p className="font-cockpit relative border-t-4 border-[#080d0a] bg-[#101a13] px-4 py-4 text-[8px] leading-loose sm:px-6 sm:text-[10px]">
					&gt; ROUND 1: {ctf.rounds[0].dates.toUpperCase()}
					<span className="ctf-cursor" />
				</p>
			</Monitor>
		</div>
	)
}
