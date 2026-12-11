export default function Message({ texte, onFermer }) {
  return (
    <div role="status">
      {texte && (
        <div className="fixed bottom-6 right-6 flex items-center gap-4 rounded-lg border-l-4 border-ambre bg-emeraude-fonce px-5 py-4 text-sm font-semibold text-white shadow-lg">
          <span>✓ {texte}</span>
          <button onClick={onFermer} aria-label="Fermer le message" className="cursor-pointer text-lg">×</button>
        </div>
      )}
    </div>
  )
}