import { useEffect, useState } from 'react'
import { api } from '../api.js'

const CATEGORY_LABELS = {
  sedinta: 'Ședință',
  examen: 'Examen',
  deadline: 'Deadline',
  eveniment_campus: 'Eveniment campus',
  altele: 'Altele',
}

function EventExtractorBox() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingList, setLoadingList] = useState(false)
  const [error, setError] = useState(null)

  async function loadEvents() {
    setLoadingList(true)
    try {
      const items = await api.listEvents()
      setEvents(Array.isArray(items) ? items : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingList(false)
    }
  }

  useEffect(() => {
    loadEvents()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const created = await api.extractEvent(text)
      setResult(created)
      setText('')
      await loadEvents()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card">
      <h2>Extractor evenimente din text (PoC)</h2>
      <p className="muted">
        Extrage date structurate dintr-un anunț sau mesaj și le salvează în baza de date.
      </p>

      <form onSubmit={handleSubmit} className="chat-form">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ex: Ședința de proiect are loc vineri, 18 decembrie 2026, la ora 14:30, în sala C204."
          rows={3}
          minLength={5}
          maxLength={2000}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Se extrage...' : 'Extrage și salvează'}
        </button>
      </form>

      {loading && <p className="muted">Modelul analizează textul...</p>}
      {error && <div className="status status-error">{error}</div>}

      {result && (
        <div className="answer">
          <p>
            <strong>Titlu:</strong> {result.title}
          </p>
          <p>
            <strong>Categorie:</strong> {CATEGORY_LABELS[result.category] ?? result.category}
          </p>
          <p>
            <strong>Data:</strong> {result.event_date ?? 'Nespecificată'} |{' '}
            <strong>Ora:</strong> {result.event_time ?? 'Nespecificată'} |{' '}
            <strong>Locație:</strong> {result.location ?? 'Nespecificată'}
          </p>
          <p className="muted">
            Propunere generată de modelul {result.model_name} și salvată în baza de date.
          </p>
        </div>
      )}

      <div style={{ marginTop: '1rem' }}>
        <h3>Evenimente salvate ({events.length})</h3>
        {loadingList && <p className="muted">Se încarcă evenimentele...</p>}
        {!loadingList && events.length === 0 && (
          <p className="muted">Nu există încă evenimente salvate.</p>
        )}
        {events.length > 0 && (
          <ul>
            {events.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong> —{' '}
                <span>{CATEGORY_LABELS[item.category] ?? item.category}</span>
                {item.event_date ? ` | ${item.event_date}` : ''}
                {item.event_time ? ` ${item.event_time}` : ''}
                {item.location ? ` (${item.location})` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default EventExtractorBox