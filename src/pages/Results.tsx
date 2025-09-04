import { useLocation, useNavigate } from 'react-router-dom'
import type { QuizResult } from '../types'
import { motion } from 'framer-motion'

type Props = {
	onRestart: () => void
}

export default function ResultsPage({ onRestart }: Props) {
	const navigate = useNavigate()
	const location = useLocation()
	const state = (location.state ?? {}) as QuizResult

	if (!state || typeof state.score !== 'number') {
		return (
			<div>
				<p>No results to show.</p>
				<div className="mt-4">
					<button className="btn btn-primary" onClick={() => navigate('/quiz')}>Go to Quiz</button>
				</div>
			</div>
		)
	}

	const percentage = state.total ? Math.round((state.score / state.total) * 100) : 0
	const emoji = percentage >= 60 ? '🎉' : '😢'

	return (
		<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
			<div className="flex items-center gap-3 mb-4">
				<span className="score-badge">{state.score}/{state.total}</span>
				<div className="text-gray-300">{percentage}% {emoji}</div>
			</div>

			<div className="results-grid">
				{state.answers.map((ans, idx) => {
					const isCorrect = ans.isCorrect
					const q = state.questions?.[idx]
					const selectedLabel = ans.selectedIndex != null && q ? q.options[ans.selectedIndex] : '—'
					const correctLabel = q ? q.options[ans.correctIndex] : `${ans.correctIndex + 1}`
					return (
						<div key={idx} className="results-card">
							<div className="flex items-start gap-2 mb-2">
								<span role="img" aria-label={isCorrect ? 'correct' : 'incorrect'} className="text-lg">
									{isCorrect ? '✅' : '❌'}
								</span>
								<div className="text-sm font-medium">Q{idx + 1}</div>
							</div>
							{q && <div className="text-sm text-gray-200 mb-2">{q.question}</div>}
							<div className="text-xs text-gray-400">Your: <span className="text-gray-200">{selectedLabel}</span></div>
							<div className="text-xs text-gray-400">Correct: <span className="text-teal-300">{correctLabel}</span></div>
						</div>
					)
				})}
			</div>

			<div className="mt-6 flex gap-2">
				<button className="btn btn-secondary" onClick={() => navigate('/quiz')}>Back</button>
				<button className="btn btn-primary" onClick={onRestart}>Restart Quiz</button>
			</div>
		</motion.div>
	)
}
