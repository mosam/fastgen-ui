import { useState } from 'react'
import axios from 'axios'

function App() {
  // --- STATE FOR YOUTUBE TOOLS ---
  const [videoIdea, setVideoIdea] = useState('')
  const [character, setCharacter] = useState('Praa the strawberry')
  
  // --- STATE FOR GENERAL CONTENT ---
  const [generalPrompt, setGeneralPrompt] = useState('')

  // --- SHARED UI STATE ---
  const [loading, setLoading] = useState(false)
  const [outputTitle, setOutputTitle] = useState('')
  const [outputContent, setOutputContent] = useState('')

  // 1. YouTube Metadata Function
  const handleGenerateMetadata = async () => {
    setLoading(true)
    setOutputTitle('Generating YouTube SEO...')
    setOutputContent('')
    
    try {
      const response = await axios.post('http://localhost:8000/youtube-metadata', {
        video_concept: videoIdea,
        character_name: character,
        target_audience: "young children and toddlers"
      })
      setOutputTitle('YouTube Metadata Package')
      setOutputContent(response.data.generated_metadata)
    } catch (error) {
      setOutputTitle('Error')
      setOutputContent(error.response?.data?.detail || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  // 2. YouTube Script Function
  const handleGenerateScript = async () => {
    setLoading(true)
    setOutputTitle('Writing Blender Animation Script...')
    setOutputContent('')
    
    try {
      const response = await axios.post('http://localhost:8000/video-script', {
        video_idea: videoIdea,
        characters: [character],
        target_duration_seconds: 60
      })
      setOutputTitle('Blender Animation Script')
      setOutputContent(response.data.generated_script)
    } catch (error) {
      setOutputTitle('Error')
      setOutputContent(error.response?.data?.detail || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  // 3. NEW: General Content Function
  const handleGenerateGeneral = async () => {
    setLoading(true)
    setOutputTitle('Generating AI Content...')
    setOutputContent('')
    try {
      // Note: Adjust the payload {"prompt": generalPrompt} if your backend expects a different variable name!
      const response = await axios.post('http://127.0.0.1:8000/generate', {
        topic: generalPrompt,
        tone:"educational",
        max_words:100
      })
      setOutputTitle('AI Response')
      // Adjust .generated_content if your FastAPI returns a different key (like .response or .text)
      setOutputContent(response.data.generated_content || response.data.response || response.data) 
    } catch (error) {
      setOutputTitle('Error')
      setOutputContent(error.response?.data?.detail || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="dashboard-container">
      <h2>🎬 AI Content Production Engine</h2>
      
      {/* --- YOUTUBE PRODUCTION SECTION --- */}
      <h3 style={{ color: '#aaa', marginTop: '30px' }}>YouTube Production</h3>
      
      <div className="input-group">
        <label>Main Video Idea:</label>
        <textarea 
          rows="3" 
          placeholder="e.g., Learning the color red by collecting apples"
          value={videoIdea}
          onChange={(e) => setVideoIdea(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Featured Character:</label>
        <input 
          type="text" 
          value={character}
          onChange={(e) => setCharacter(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button onClick={handleGenerateMetadata} disabled={loading || !videoIdea}>
          {loading ? 'Thinking...' : 'Generate YouTube SEO'}
        </button>
        <button onClick={handleGenerateScript} disabled={loading || !videoIdea}>
          {loading ? 'Thinking...' : 'Generate 3D Script'}
        </button>
      </div>

      <hr className="divider" />

      {/* --- GENERAL CONTENT SECTION --- */}
      <h3 style={{ color: '#aaa' }}>General Content Assistant</h3>
      
      <div className="input-group">
        <label>Ask the AI Anything:</label>
        <textarea 
          rows="3" 
          placeholder="e.g., Write a catchy tweet about a new strawberry character..."
          value={generalPrompt}
          onChange={(e) => setGeneralPrompt(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button 
          onClick={handleGenerateGeneral} 
          disabled={loading || !generalPrompt}
          style={{ background: '#28a745' }} /* Green button to differentiate it */
        >
          {loading ? 'Thinking...' : 'Generate General Content'}
        </button>
      </div>

      {/* --- SHARED OUTPUT BOX --- */}
      {outputTitle && (
        <div className="output-box" style={{ marginTop: '30px' }}>
          <h3>{outputTitle}</h3>
          <p>{outputContent}</p>
        </div>
      )}
    </div>
  )
}

export default App