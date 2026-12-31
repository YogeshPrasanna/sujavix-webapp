import { Maximize2 } from 'lucide-react'
import { showroom } from '../data/copy'
import { siteConfig } from '../data/siteConfig'
import StoneImage from './StoneImage'

export default function SlabPreview({ stone, onExpand }) {
  return (
    <div className="slab-space">
      <img className="factory" src={siteConfig.backdrop} alt="" fetchPriority="high" />
      <button
        className="expand"
        onClick={onExpand}
        aria-label={showroom.expand}
        aria-haspopup="dialog"
      >
        <Maximize2 size={17} />
        <span>{showroom.expand}</span>
      </button>
      <button
        className="slab"
        aria-label={'View ' + stone.name + ' close up'}
        aria-describedby="preview-note"
        aria-haspopup="dialog"
        onClick={onExpand}
      >
        {/* Only the moving assembly remounts. The button keeps its focus and the factory stays fixed. */}
        <span className="slab-assembly" key={stone.id}>
          <span className="slab-glow" aria-hidden="true" />
          <span className="slab-panel">
            <StoneImage stone={stone} eager />
          </span>
          <span className="slab-foot left-foot" aria-hidden="true" />
          <span className="slab-foot right-foot" aria-hidden="true" />
        </span>
      </button>
    </div>
  )
}
