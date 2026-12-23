type Props = {
  label?: string | null
  className?: string
}

/** Small visible credit for AI illustration photos. Renders nothing when unlabeled. */
export default function AiImageLabel({ label, className = '' }: Props) {
  if (!label) return null
  return (
    <span
      className={`pointer-events-none absolute bottom-1.5 left-1.5 z-[1] max-w-[calc(100%-0.75rem)] whitespace-normal rounded bg-ink/75 px-1.5 py-0.5 font-thai text-[9px] font-medium leading-tight text-cream ${className}`}
    >
      {label}
    </span>
  )
}
