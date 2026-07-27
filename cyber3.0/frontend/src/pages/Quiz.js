import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './Quiz.css';

export default function Quiz() {
  const { moduleId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get(`/modules/${moduleId}/quiz`)
      .then(d => setQuestions(d.questions || []))
      .catch(() => setError('Quiz not found.'))
      .finally(() => setLoading(false));
  }, [moduleId, user, navigate]);

  const select = (qId, idx) => setAnswers(a => ({ ...a, [qId]: idx }));

  const submit = async () => {
    if (Object.keys(answers).length < questions.length) {
      setError('Please answer all questions before submitting.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const payload = Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId: parseInt(questionId), selectedIndex }));
      const res = await api.post(`/modules/${moduleId}/quiz/submit`, { answers: payload });
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="page-loading"><div className="spinner"></div></div>;

  if (result) {
    return (
      <div className="quiz-page section">
        <div className="container-narrow">
          <div className={`quiz-result-header ${result.passed ? 'passed' : 'failed'}`}>
            <div className="quiz-score">{result.score}/{result.total}</div>
            <div className="quiz-score-label">{result.passed ? 'Passed' : 'Not Passed'}</div>
            <p className="quiz-score-sub">{result.passed ? 'Well done. You passed the module knowledge check.' : 'You need 80% to pass. Review the material and try again.'}</p>
          </div>

          <div className="quiz-review">
            <h2 className="quiz-review-title">Review</h2>
            {result.results.map((r, i) => (
              <div className={`quiz-review-item ${r.correct ? 'correct' : 'incorrect'}`} key={r.questionId}>
                <div className="quiz-review-q">
                  <span className="quiz-review-indicator">{r.correct ? 'Correct' : 'Incorrect'}</span>
                  <p className="quiz-review-question">{i + 1}. {r.question}</p>
                </div>
                <div className="quiz-review-options">
                  {(typeof r.options === 'string' ? JSON.parse(r.options) : r.options).map((opt, idx) => (
                    <div key={idx} className={`quiz-review-option ${idx === r.correctIndex ? 'correct-opt' : ''} ${answers[r.questionId] === idx && idx !== r.correctIndex ? 'wrong-opt' : ''}`}>
                      {opt}
                    </div>
                  ))}
                </div>
                {r.rationale && <p className="quiz-rationale">{r.rationale}</p>}
              </div>
            ))}
          </div>

          <div style={{display:'flex', gap: 12, marginTop: 32}}>
            {!result.passed && <button className="btn btn-primary" onClick={() => { setResult(null); setAnswers({}); }}>Retake Quiz</button>}
            <Link to="/courses" className="btn btn-secondary">Back to Courses</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page section">
      <div className="container-narrow">
        <div className="quiz-header">
          <span className="section-eyebrow">Knowledge Check</span>
          <h1 className="section-title" style={{fontSize:'1.6rem'}}>Module Quiz</h1>
          <p style={{color:'var(--gray)', marginTop: 8}}>Answer all {questions.length} questions. You need 80% to pass.</p>
        </div>

        {error && <div className="alert alert-error" style={{marginBottom: 24}}>{error}</div>}

        {questions.map((q, i) => {
          const opts = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;
          return (
            <div className="quiz-question-card" key={q.id}>
              <p className="quiz-question-text"><span className="text-gray text-mono">Q{i+1}.</span> {q.question}</p>
              <div className="quiz-options">
                {opts.map((opt, idx) => (
                  <button key={idx} className={`quiz-option ${answers[q.id] === idx ? 'selected' : ''}`} onClick={() => select(q.id, idx)}>
                    <span className="quiz-option-letter">{String.fromCharCode(65+idx)}</span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <button className="btn btn-primary" style={{marginTop: 16, padding:'14px 32px'}} onClick={submit} disabled={submitting}>
          {submitting ? <span className="spinner"></span> : `Submit Quiz (${Object.keys(answers).length}/${questions.length} answered)`}
        </button>
      </div>
    </div>
  );
}
