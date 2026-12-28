import { cn } from '@/lib/utils'

/** A sheet of our printed newsletter: squared paper between two rows of tiles. */
export function Paper({
	children,
	className,
}: {
	children: React.ReactNode
	className?: string
}) {
	return (
		<div className="border-4 border-black font-print">
			<div className="tiles" />
			<div className={cn('paper', className)}>{children}</div>
			<div className="tiles" />
		</div>
	)
}

/** A cockpit monitor, like the one in the intro. */
export function Monitor({
	children,
	className,
}: {
	children: React.ReactNode
	className?: string
}) {
	return (
		<div className="monitor">
			<div className={cn('monitor-screen', className)}>{children}</div>
			<div aria-hidden="true" className="mt-4 flex items-center justify-between">
				<div
					className="h-4 w-24"
					style={{
						background:
							'repeating-linear-gradient(90deg,#283438 0 4px,transparent 4px 8px)',
					}}
				/>
				<div className="flex gap-1 bg-[#1a251d] p-1">
					{['#7ed957', '#7ed957', '#405147', '#405147'].map((color, i) => (
						<span key={i} className="h-2 w-3" style={{ background: color }} />
					))}
				</div>
			</div>
		</div>
	)
}
