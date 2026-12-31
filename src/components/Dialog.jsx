import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ title, close, children, drawer = false }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={drawer ? 'drawer' : 'lightbox'}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="dialog-top">
          <span>{title}</span>
          <button className="circle" aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
