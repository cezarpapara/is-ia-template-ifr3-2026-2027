import { useEffect, useState } from 'react'
import { api } from '../api.js'

// Exemple de intrebari, puse pe butoane
const EXAMPLES = [
  'Ce este o diagrama de clase UML?',
  'Explica pe scurt diferenta dintre cerinte functionale si nefunctionale.',
  'Da-mi 3 idei de aplicatii care folosesc un model de limbaj local.',
]

// Instructiunea de sistem: spune modelului cum sa se comporte
const SYSTEM_PROMPT = 'Esti un asistent pentru studentii la informatica. Raspunde clar si pe scurt, in limba romana.'

// Pagina Asistent IA: intrebari libere catre model + propunere de subsarcini
function AssistantPage() {
  const [aiStatus, setAiStatus] = useState(null)
  const [models, setModels] = useState([])
  const [selectedModel, setSelectedModel] = useState('')
  const [statusLoading, setStatusLoading] = useState(false)
  const [statusError, setStatusError] = useState(null)

  const [message, setMessage] = useState('')
  const [answer, setAnswer] = useState(null)
  const [thinking, setThinking] = useState(false)
  const [error, setError] = useState(null)

  const [tasks, setTasks] = useState([])
  const [taskId, setTaskId] = useState('')
  const [subtasks, setSubtasks] = useState([])
  const [subtasksModel, setSubtasksModel] = useState('')
  const [subtasksLoading, setSubtasksLoading] = useState(false)
  const [subtasksError, setSubtasksError] = useState(null)

  // Incarca statusul Ollama si lista de modele
  async function loadAiStatus() {
    setStatusLoading(true)
    setStatusError(null)
    try {
      const data = await api.getAiStatus()
      setAiStatus(data)
      const availableModels = data.models || []
      setModels(availableModels)
      if (availableModels.length > 0) {
        setSelectedModel((prev) => (availableModels.includes(prev) ? prev : data.model || availableModels[0]))
      } else {
        setSelectedModel('')
      }
    } catch (err) {
      setStatusError(err.message)
      setAiStatus({ ollama: 'indisponibil', model: '', models: [], detalii: err.message })
    } finally {
      setStatusLoading(false)
    }
  }

  // Initializare: incarcam sarcinile si statusul Ollama
  useEffect(() => {
    loadAiStatus()

    api.getTasks()
      .then((data) => setTasks(data))
      .catch((err) => setSubtasksError(err.message))
  }, [])

  const isAiDisabled = !aiStatus || aiStatus.ollama === 'indisponibil' || models.length === 0

  // POST /api/ai/chat
  async function ask(text) {
    if (!text.trim()) {
      return
    }
    setThinking(true)
    setError(null)
    setAnswer(null)
    try {
      const data = await api.chat(text, SYSTEM_PROMPT, selectedModel)
      setAnswer(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setThinking(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    ask(message)
  }

  function handleExample(text) {
    setMessage(text)
    ask(text)
  }

  // POST /api/ai/tasks/{id}/subtasks
  async function handleSubtasks() {
    if (!taskId) return
    setSubtasksLoading(true)
    setSubtasksError(null)
    setSubtasks([])
    setSubtasksModel('')
    try {
      const data = await api.suggestSubtasks(taskId, selectedModel)
      setSubtasks(data.subtasks)
      setSubtasksModel(data.model)
    } catch (err) {
      setSubtasksError(err.message)
    } finally {
      setSubtasksLoading(false)
    }
  }

  return (
    <>
      <h1>Asistent IA</h1>
      <p className="subtitle">Intrebarile sunt trimise modelului de limbaj care ruleaza local, in Ollama.</p>

      {/* Selectie model Ollama */}
      <section className="card">
        <h2>Configurare model</h2>
        <div className="form" style={{ alignItems: 'center' }}>
          <label htmlFor="model-select"><strong>Model activ:</strong></label>
          <select
            id="model-select"
            value={selectedModel}
            onChange={(event) => setSelectedModel(event.target.value)}
            disabled={models.length === 0 || statusLoading}
          >
            {models.length === 0 && <option value="">Niciun model disponibil</option>}
            {models.map((modelName) => (
              <option key={modelName} value={modelName}>{modelName}</option>
            ))}
          </select>
          <button
            type="button"
            className="button-secondary"
            onClick={loadAiStatus}
            disabled={statusLoading}
          >
            {statusLoading ? 'Se verifica...' : 'Reincarca modele'}
          </button>
        </div>

        {statusError && <div className="status status-error">{statusError}</div>}

        {aiStatus && aiStatus.ollama === 'indisponibil' && (
          <div className="status status-error">
            <strong>Ollama este indisponibil:</strong> {aiStatus.detalii}
          </div>
        )}

        {aiStatus && aiStatus.ollama === 'disponibil' && models.length === 0 && (
          <div className="status status-error">
            Ollama ruleaza, dar nu are niciun model descarcat. Rulati pe calculator: <code>ollama pull qwen2.5:1.5b</code>
          </div>
        )}

        {aiStatus && aiStatus.ollama === 'disponibil' && models.length > 0 && (
          <p className="muted" style={{ marginTop: '8px', marginBottom: 0 }}>
            {aiStatus.detalii}
          </p>
        )}
      </section>

      <section className="card">
        <h2>Intreaba modelul</h2>
        <form onSubmit={handleSubmit} className="chat-form">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Scrieti o intrebare..."
            rows={3}
            required
            disabled={isAiDisabled}
          />
          <button type="submit" disabled={thinking || isAiDisabled}>Trimite</button>
        </form>

        <div className="examples">
          {EXAMPLES.map((text) => (
            <button
              key={text}
              className="button-secondary"
              onClick={() => handleExample(text)}
              disabled={thinking || isAiDisabled}
            >
              {text}
            </button>
          ))}
        </div>

        {thinking && <p className="muted">Modelul se gandeste...</p>}

        {error && <div className="status status-error">{error}</div>}

        {answer && (
          <div className="answer">
            <p className="muted">Raspuns ({answer.model}):</p>
            <p>{answer.answer}</p>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Propune subsarcini</h2>
        <p className="muted">Modelul imparte sarcina aleasa in 3-5 pasi. Propunerile nu se salveaza.</p>

        <div className="form">
          <select
            value={taskId}
            onChange={(event) => setTaskId(event.target.value)}
            disabled={isAiDisabled || tasks.length === 0}
          >
            <option value="">Alege sarcina</option>
            {tasks.map((task) => (
              <option key={task.id} value={task.id}>{task.title}</option>
            ))}
          </select>
          <button onClick={handleSubtasks} disabled={!taskId || subtasksLoading || isAiDisabled}>
            Propune subsarcini
          </button>
        </div>

        {subtasksLoading && <p className="muted">Modelul se gandeste...</p>}

        {subtasksError && <div className="status status-error">{subtasksError}</div>}

        {subtasks.length > 0 && (
          <div className="answer">
            <p className="muted">Subsarcini propuse ({subtasksModel}):</p>
            <ol className="subtasks">
              {subtasks.map((subtask, index) => (
                <li key={index}>{subtask}</li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </>
  )
}

export default AssistantPage
