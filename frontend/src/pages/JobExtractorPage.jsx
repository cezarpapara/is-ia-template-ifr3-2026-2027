import { useState } from 'react'
import { api } from '../api.js'

const SAMPLE_JOB = `Căutăm Frontend Developer cu experiență de 2 ani în React și JavaScript.
Rol full-time, program hybrid în București. Salariul se discută la interviu.`

export default function JobExtractorPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)

    try {
      const data = await api.extractJob(text)
      setResult(data)
    } catch (err) {
      setError(err.message || 'A apărut o eroare la extragerea datelor.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Scaner Anunțuri de Angajare</h1>
      <p>
        Introdu mai jos un anunt de angajare pentru a genera un rezumat cu informatiile principale.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <textarea
            rows={8}
            style={{ width: '100%', padding: '0.6rem' }}
            placeholder="Pune aici anuntul de angajare (minim 20 de caractere)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Se extrag datele...' : 'Extrage datele'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setText(SAMPLE_JOB)
              setError('')
            }}
          >
            Încarcă exemplu
          </button>
        </div>
      </form>

      {error && (
        <div style={{ padding: '0.75rem', border: '1px solid #c0392b', marginBottom: '1rem' }}>
          <strong>Eroare:</strong> {error}
        </div>
      )}

      {result && (
        <div>
          <h2>Rezultat structurat</h2>
          <ul>
            <li><strong>Functie:</strong> {result.rol ?? 'Nespecificat'}</li>
            <li>
              <strong>Limbi straine:</strong>{' '}
              {result.limbi_straine?.length ? result.limbi_straine.join(', ') : 'Nicio limba menționata'}
            </li>

            <li>
              <strong>Experiență (ani):</strong>{' '}
              {result.experienta_ani !== null && result.experienta_ani !== undefined
                ? result.experienta_ani
                : 'Nespecificată'}
            </li>

            <li>
              <strong>Tehnologii:</strong>
              {result.tehnologii?.length ? (
                <ul style={{ marginTop: '0.25rem' }}>
                  {result.tehnologii.map((tech, idx) => (
                    <li key={idx}>{tech}</li>
                  ))}
                </ul>
              ) : (
                ' Nicio tehnologie menționată'
              )}
            </li>

            <li>
              <strong>Responsabilități:</strong>
              {result.responsabilitati?.length ? (
                <ul style={{ marginTop: '0.25rem' }}>
                  {result.responsabilitati.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                ' Nespecificate'
              )}
            </li>

            <li style={{ marginTop: '0.75rem' }}><strong>Mod lucru:</strong> {result.mod_lucru}</li>
            <li><strong>Tip program:</strong> {result.tip_program}</li>

            <li style={{ marginTop: '0.75rem' }}><strong>Companie:</strong> {result.companie ?? 'Nespecificată'}</li>
            <li><strong>Salariu menționat:</strong> {result.salariu_mentionat ? 'Da' : 'Nu'}</li>
          </ul>

          {/*<h3>JSON brut</h3>*/}
          {/*<pre style={{ padding: '0.75rem', overflowX: 'auto' }}>*/}
          {/*  {JSON.stringify(result, null, 2)}*/}
          {/*</pre>*/}
        </div>
      )}
    </div>
  )
}
