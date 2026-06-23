'use client'

interface HealthRingProps {
  score?: number
  size?: number
  label?: string
}

export default function HealthRing({ score = 72, size = 88, label = "Health" }: HealthRingProps) {
  const r = size / 2 - 6
  const c = 2 * Math.PI * r
  const off = c - (score / 100) * c
  const color = score >= 70 ? "#22C55E" : score >= 50 ? "#FFB020" : "#FF4D6D"

  return (
    <div className="pm-ring">
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="4" fill="none"/>
        <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth="4" fill="none"
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}/>
      </svg>
      <div className="pm-ring-inner">
        <strong>{score}</strong>
        <em>{label}</em>
      </div>
    </div>
  )
}
