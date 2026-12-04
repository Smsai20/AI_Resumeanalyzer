
import { useState } from "react";
import {
  FileText,
  Upload,
  Sparkles,
  Briefcase,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import "./App.css";
import { analyzeResume } from "./services/analyzeService";

function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // PDF validation
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please upload PDF files only!");
      setResume(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5 MB!");
      setResume(null);
      event.target.value = "";
      return;
    }

    setResume(selectedFile);
    setResult(null);
    setError("");
  };

  // Analyze Resume
  const handleAnalyze = async () => {
    if (!resume || !jobDescription.trim()) {
      setError("Please upload your resume and enter job description.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const data = await analyzeResume(resume, jobDescription);

      if (!data.success || !data.analysis) {
        throw new Error("Invalid response from server.");
      }

      setResult(data.analysis);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>
          <Sparkles /> ResumeAI
        </h2>
        <span>AI Resume Analyzer</span>
      </nav>

      <main className="container">
        <section className="hero">
          <span className="tag">AI POWERED RESUME ANALYSIS</span>

          <h1>
            Make Your Resume <span>Stand Out</span>
          </h1>

          <p>
            Upload your resume and compare it with a job description.
            Discover your strengths and improve your chances of getting hired.
          </p>
        </section>

        <section className="analyzer">
          <div className="upload-section">
            <h3>
              <FileText /> Upload Your Resume
            </h3>

            <label className="upload-box">
              <Upload size={35} />

              <strong>Click to upload your resume</strong>
              <p>PDF files only (Maximum 5 MB)</p>

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
              />

              {resume && (
                <span className="file-name">{resume.name}</span>
              )}
            </label>
          </div>

          <div className="job-section">
            <h3>
              <Briefcase /> Job Description
            </h3>

            <textarea
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setError("");
              }}
            />
          </div>

          <button
            className="analyze-btn"
            disabled={!resume || !jobDescription.trim() || loading}
            onClick={handleAnalyze}
          >
            {loading ? (
              <>
                <LoaderCircle size={18} />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze My Resume
              </>
            )}
          </button>

          {error && (
            <p className="error-message">
              <AlertCircle size={18} />
              {error}
            </p>
          )}
        </section>

        {result && (
          <section className="features">
            <div>
              <CheckCircle />
              <h4>ATS Score</h4>
              <h2>{result.score ?? 0}%</h2>
            </div>

            <div>
              <CheckCircle />
              <h4>Matched Skills</h4>
              {result.matchedSkills?.length > 0 ? (
                <p>{result.matchedSkills.join(", ")}</p>
              ) : (
                <p>No matched skills found.</p>
              )}
            </div>

            <div>
              <AlertCircle />
              <h4>Missing Skills</h4>
              {result.missingSkills?.length > 0 ? (
                <p>{result.missingSkills.join(", ")}</p>
              ) : (
                <p>No missing skills found.</p>
              )}
            </div>

            <div>
              <Sparkles />
              <h4>AI Suggestions</h4>
              {result.suggestions?.length > 0 ? (
                <ul>
                  {result.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              ) : (
                <p>No suggestions available.</p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
