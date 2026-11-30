export default function Loading() {
  return <div className="page-content" aria-label="Cargando contenido"><div className="loading-grid">{[1, 2, 3].map((item) => <div className="skeleton-card" key={item}><div /><span /><span /></div>)}</div></div>;
}
