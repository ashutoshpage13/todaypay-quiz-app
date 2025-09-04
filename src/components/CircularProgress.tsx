import { motion } from 'framer-motion'

type Props = {
	value: number // 0..100
	label: string
}

export default function CircularProgress({ value, label }: Props) {
	const radius = 18
	const circumference = 2 * Math.PI * radius
	const clamped = Math.max(0, Math.min(100, value))
	const offset = circumference - (clamped / 100) * circumference
	return (
		<div className="relative w-12 h-12" aria-label="Progress">
			<svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
				<circle cx="22" cy="22" r={radius} className="stroke-gray-700 fill-transparent" strokeWidth="6" />
				<motion.circle
					cx="22"
					cy="22"
					r={radius}
					className="stroke-teal-400 fill-transparent"
					strokeWidth="6"
					style={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
					animate={{ strokeDashoffset: offset }}
					transition={{ type: 'tween', duration: 0.2 }}
				/>
			</svg>
			<div className="absolute inset-0 grid place-items-center text-[10px] text-teal-300">{label}</div>
		</div>
	)
}
