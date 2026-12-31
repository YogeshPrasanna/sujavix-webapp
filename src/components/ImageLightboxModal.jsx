import { useState } from 'react'
import { Award, ZoomIn, ZoomOut, Download } from 'lucide-react'
import Dialog from './Dialog'
import StoneImage from './StoneImage'

export default function ImageLightboxModal({ item, close, title }) {
  const [zoom, setZoom] = useState(false)
  const pdf = item.preview?.endsWith('.pdf')
  return (
    <Dialog title={title || item.name || item.title} close={close}>
      {pdf ? (
        <iframe title={item.title} src={item.preview} className="w-full h-[68vh]" />
      ) : item.slug || item.preview ? (
        <div className="zoom-area">
          <button
            aria-label={zoom ? 'Zoom out' : 'Zoom in'}
            onClick={() => setZoom(!zoom)}
            className={zoom ? 'zoomed' : ''}
          >
            {item.slug ? (
              <StoneImage stone={item} eager />
            ) : (
              <img src={item.preview} alt={item.title} />
            )}
            <span className="circle">{zoom ? <ZoomOut /> : <ZoomIn />}</span>
          </button>
        </div>
      ) : (
        <div className="paper">
          <Award size={54} />
          <h2>{item.title}</h2>
          <p>{item.status}</p>
          <p>{item.note}</p>
        </div>
      )}
      {item.download && (
        <a className="btn gold m-5" href={item.download} download>
          <Download />
          Download
        </a>
      )}
    </Dialog>
  )
}
