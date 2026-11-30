"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="empty-state page-content"><span>☁</span><h3>Algo no salió como esperábamos</h3><p>Intenta cargar esta página otra vez.</p><button className="text-action" onClick={() => reset()}>Volver a intentar ↗</button></div>;
}
