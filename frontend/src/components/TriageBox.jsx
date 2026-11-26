import { useState } from 'react'
import { api } from '../api.js'

 /* Priorityyyy */
const PRIORITY_STYLES = {
  1: { label: 'Mică (1)', bg: '#dcfce7', color: '#166534', border: '#86efac' },
  2: { label: 'Medie (2)', bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
  3: { label: 'Mare / Urgentă (3)', bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
}

export default function TriageBox() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    setSavedMsg(null)

    try {
      const data = await api.triage(text)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveToDb() {
    if (!result) return
    setSaving(true)
    setError(null)

    try {
      await api.createTask({
        title: `[AI - ${result.category.toUpperCase()}] ${result.summary}`,
        description: `Problema semnalata: ${text}\n\nEstimare AI: ${result.estimated_hours} ore\nMotivare AI: ${result.reason}`,
        status: 'de_facut',
        priority: result.priority,
        project_id: null,
      })
      setSavedMsg('✅ Tichetul a fost salvat în baza de date! Îl poți vedea în pagina „Sarcini”.')
    } catch (err) {
      setError('Eroare la salvarea în baza de date: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const pStyle = result ? (PRIORITY_STYLES[result.priority] || PRIORITY_STYLES[2]) : null

  return (
    <section
      className="card"
      style={{
        borderTop: '4px solid #6366f1',
        background: 'linear-gradient(to bottom, #ffffff, #f8fafc)',
        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.08)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h2 style={{ margin: 0, color: '#1e1b4b' }}>🤖 Triaj Inteligent Tichet (PoC LLM)</h2>
        <span style={{ background: '#e0e7ff', color: '#4338ca', padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 'bold' }}>
          Ollama + PostgreSQL
        </span>
      </div>

      <p className="muted" style={{ marginBottom: '1rem' }}>
        Descrie o eroare sau o cerință, iar modelul AI o clasifică automat și o pregătește pentru baza de date.
      </p>

      <form onSubmit={handleSubmit} className="chat-form">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ex: Pagina de plată dă eroare 500 când utilizatorul introduce un card expirat..."
          rows={3}
          required
          style={{ borderColor: '#c7d2fe', borderRadius: '8px' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
        >
          {loading ? '⏳ Modelul AI analizează...' : '✨ Analizează tichetul'}
        </button>
      </form>

      {error && <div className="status status-error" style={{ marginTop: '1rem' }}>{error}</div>}

      {result && (
        <div style={{ marginTop: '1.5rem', padding: '1.25rem', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.05rem', color: '#334155' }}>
            📊 Rezultatul analizei AI
          </h3>

          {/* Grila cu 3 box-uri colorate */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: pStyle.bg, border: `1px solid ${pStyle.border}` }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: pStyle.color, fontWeight: 'bold' }}>Prioritate</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: pStyle.color, marginTop: '0.2rem' }}>{pStyle.label}</div>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#1e40af', fontWeight: 'bold' }}>Categorie</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e3a8a', marginTop: '0.2rem' }}>{result.category}</div>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: '#f3e8ff', border: '1px solid #d8b4fe' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#6b21a8', fontWeight: 'bold' }}>Efort Estimat</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#581c87', marginTop: '0.2rem' }}>⏱️ {result.estimated_hours} ore</div>
            </div>
          </div>

          {/* Chenare pentru Rezumat si Motivare */}
          <div style={{ padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #6366f1', marginBottom: '0.75rem' }}>
            <strong>📝 Rezumat:</strong> {result.summary}
          </div>

          <div style={{ padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #94a3b8', marginBottom: '1rem' }}>
            <strong>💡 Motivare AI:</strong> {result.reason}
          </div>

          {/* Buton salvare in Baza de Date */}
          <button
            type="button"
            onClick={handleSaveToDb}
            disabled={saving || Boolean(savedMsg)}
            style={{
              backgroundColor: savedMsg ? '#16a34a' : '#0f172a',
              color: '#ffffff',
              width: '100%',
              padding: '0.65rem',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: savedMsg ? 'default' : 'pointer',
            }}
          >
            {saving ? 'Se salvează în PostgreSQL...' : savedMsg ? '✔ Salvat în Baza de Date' : '💾 Salvează tichetul ca Sarcină în Baza de Date'}
          </button>

          {savedMsg && (
            <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '8px', fontWeight: '500' }}>
              {savedMsg}
            </div>
          )}
        </div>
      )}
    </section>
  )
}