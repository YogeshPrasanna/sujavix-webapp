export default function ParallaxFrame({ className = '', children }) {
  return (
    <div className={'parallax ' + className}>
      <div className="depth">{children}</div>
    </div>
  )
}
