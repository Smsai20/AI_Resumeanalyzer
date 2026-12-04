
import { useState } from "react";
import { FileText, Upload, Sparkles, Briefcase, CheckCircle } from "lucide-react";
import "./App.css";

function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState(null);

  const handleFileChange = (event) => {
    setResume(event.target.files[0]);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2><Sparkles /> ResumeAI</h2>
        <span>AI Resume Analyzer</span>
      </nav>

      <main className="container">
        <section className="hero">
          <span className="tag">AI POWERED RESUME ANALYSIS</span>
          <h1>Make Your Resume <span>Stand Out</span></h1>
          <p>
            Upload your resume and compare it with a job description.
            Discover your strengths and improve your chances of getting hired.
          </p>
        </section>

        <section className="analyzer">
          <div className="upload-section">
            <h3><FileText /> Upload Your Resume</h3>
            <label className="upload-box">
              <Upload size={35} />
              <strong>Click to upload your resume</strong>
              <p>PDF files only</p>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
              />
              {resume && <span className="file-name">{resume.name}</span>}
            </label>
          </div>

          <div className="job-section">
            <h3><Briefcase /> Job Description</h3>
            <textarea
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
<button
  className="analyze-btn"
  disabled={!resume || !jobDescription.trim()}
  onClick={() => alert("Resume uploaded successfully!")}
>
  <Sparkles size={18} />
  Analyze My Resume
</button>
        </section>

        <section className="features">
          <div><CheckCircle /><h4>ATS Score</h4><p>Check resume compatibility</p></div>
          <div><CheckCircle /><h4>Skill Matching</h4><p>Find matched and missing skills</p></div>
          <div><CheckCircle /><h4>AI Suggestions</h4><p>Get improvement tips</p></div>
        </section>
      </main>
    </div>
  );
}

export default App;
