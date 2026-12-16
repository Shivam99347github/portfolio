export default function Loader({ hidden }) {
  return (
    <div id="loader" className={hidden ? 'hidden' : ''}>
      <div className="loader-logo">SK</div>
      <div className="loader-bar-wrap"><div className="loader-bar"></div></div>
      <div className="loader-text">Initializing portfolio...</div>
    </div>
  )
}
