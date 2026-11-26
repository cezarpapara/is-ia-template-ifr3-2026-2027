import { useState } from 'react'
import { api } from '../api.js'

const PRIORITY_STYLES = {
  1: { label: 'Mică (1)', bg: '#dcfce7', color: '#166534', border: '#86efac' },
  2: { label: 'Medie (2)', bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
  3: { label: 'Mare (3)', bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
}

const EXAMPLES = [
  'Serverul a picat și baza de date refuză conexiunile.',
  'Butonul de comandă iese din ecran pe telefonul mobil.',
  'Vrem o temă Dark Mode pentru interfață.',
]

export default function TriageBox() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    setSaved(false)

    try {
      const data = await api.triage(text)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    try {
      const res = await fetch('http://localhost:8000/api/projects')
      const projects = res.ok ? await res.json() : []
      const projectId = projects.length > 0 ? projects[0].id : 1

      await api.createTask({
        title: `[AI - ${result.category.toUpperCase()}] ${result.summary}`,
        description: `Problema: ${text}\nEstimare AI: ${result.estimated_hours} ore\nMotivare: ${result.reason}`,
        status: 'de_facut',
        priority: result.priority,
        project_id: projectId,
      })
      setSaved(true)
    } catch (err) {
      setError('Eroare la salvare: ' + err.message)
    }
  }

  const pStyle = result ? (PRIORITY_STYLES[result.priority] || PRIORITY_STYLES[2]) : null

  return (
    <section className="card" style={{ borderTop: '4px solid #6366f1' }}>
      <h2>🤖 Triaj Inteligent Tichet (PoC LLM)</h2>
      <p className="muted">Scrie o problemă sau alege un exemplu rapid pentru clasificare automată.</p>

      {/* Exemple rapide */}
      <div className="examples">
        {EXAMPLES.map((ex, i) => (
          <button
            key={i}
            type="button"
            className="button-secondary"
            onClick={() => {
              setText(ex)
              setResult(null)
              setSaved(false)
            }}
          >
            Exemplu {i + 1}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="chat-form">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Descrie problema aici..."
          rows={3}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Se analizează...' : '✨ Analizează tichetul'}
        </button>
      </form>

      {error && <div className="status status-error">{error}</div>}

      {result && (
        <div style={{ marginTop: '1rem' }}>
          {/* 3 box-uri colorate */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '8px', background: pStyle.bg, color: pStyle.color, border: `1px solid ${pStyle.border}` }}>
              <small>PRIORITATE</small>
              <div><strong>{pStyle.label}</strong></div>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: '8px', background: '#eff6ff', color: '#1e3a8a', border: '1px solid #bfdbfe' }}>
              <small>CATEGORIE</small>
              <div><strong>{result.category}</strong></div>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: '8px', background: '#f3e8ff', color: '#581c87', border: '1px solid #d8b4fe' }}>
              <small>ESTIMARE</small>
              <div><strong>⏱️ {result.estimated_hours} ore</strong></div>
            </div>
          </div>

          <div className="answer">
            <p><strong>Rezumat:</strong> {result.summary}</p>
            <p><strong>Motivare AI:</strong> {result.reason}</p>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saved}
            style={{ background: saved ? '#16a34a' : '#1e1b4b', width: '100%' }}
          >
            {saved ? '✔ Salvat în baza de date (vezi pagina Sarcini)' : '💾 Salvează ca Sarcină în Baza de Date'}
          </button>
        </div>
      )}
    </section>
  )
}