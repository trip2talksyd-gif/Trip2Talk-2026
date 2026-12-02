import { useEffect, useRef } from 'react'

export default function PlanDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  body: string
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useRef(`plan-dialog-${Math.random().toString(36).slice(2)}`)

  useEffect(() => {
    const node = dialogRef.current
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId.current}
      className="w-[min(100%-2rem,28rem)] rounded-3xl bg-[#faf9f5] p-5 text-[#242a25] backdrop:bg-[#1c2a26]/50"
      onClose={() => {
        if (open) onCancel()
      }}
    >
      <h2 id={titleId.current} className="text-xl font-bold">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6">{body}</p>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex min-h-11 items-center rounded-2xl bg-[#31594d] px-4 font-bold text-white"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
