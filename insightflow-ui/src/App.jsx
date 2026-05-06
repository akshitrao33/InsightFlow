import { useEffect, useState } from 'react'
import axios from 'axios'
import { 
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts'
import { BarChart2, Zap, LayoutDashboard, RefreshCcw } from 'lucide-react'
import './App.css'

function App() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard') // 'dashboard' or 'analytics'

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8080/api/reviews");
      setReviews(res.data);
    } catch (err) {
      console.error("Backend error", err);
    } finally {
      setLoading(false);
    }
  }

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      await axios.post("http://localhost:8080/api/analyze");
      setTimeout(fetchReviews, 2000); // Wait 2s for Java to finish
    } catch (err) {
      alert("Error connecting to AI Backend");
    } finally {
      setIsAnalyzing(false);
    }
  }

  useEffect(() => { fetchReviews() }, [])

  // --- DATA PREPARATION ---
  
  // Data for Pie Chart (Sentiment)
  const sentimentData = [
    { name: 'Positive', value: reviews.filter(r => r.sentiment === 'POSITIVE').length, color: '#10B981' },
    { name: 'Negative', value: reviews.filter(r => r.sentiment === 'NEGATIVE').length, color: '#EF4444' },
    { name: 'Neutral', value: reviews.filter(r => r.sentiment === 'NEUTRAL').length, color: '#F59E0B' },
  ].filter(d => d.value > 0);

  // Data for Bar Chart (Categories)
  const categoryData = [
    { name: 'Bugs', count: reviews.filter(r => r.category === 'BUG').length },
    { name: 'Features', count: reviews.filter(r => r.category === 'FEATURE').length },
    { name: 'Pricing', count: reviews.filter(r => r.category === 'PRICING').length },
    { name: 'Other', count: reviews.filter(r => r.category === 'OTHER').length },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <Zap color="#6366f1" fill="#6366f1" />
          <span>InsightFlow</span>
        </div>
        <nav>
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20}/> Dashboard
          </div>
          <div 
            className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart2 size={20}/> Analytics
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header>
          <div>
            <h1>{activeTab === 'dashboard' ? 'Overview' : 'Deep Dive Analytics'}</h1>
            <p className="subtitle">Real-time AI categorization of user reviews</p>
          </div>
          <button 
            className="analyze-btn" 
            onClick={handleAnalyze} 
            disabled={isAnalyzing}
          >
            <RefreshCcw className={isAnalyzing ? "spin" : ""} size={18} />
            {isAnalyzing ? "AI Analyzing..." : "Trigger AI Analysis"}
          </button>
        </header>

        {/* --- VIEW 1: DASHBOARD --- */}
        {activeTab === 'dashboard' && (
          <>
            <div className="stats-grid">
              <div className="card">
                <h3>Total Reviews</h3>
                <div className="big-number">{reviews.length}</div>
                <div className="trend">Updated just now</div>
              </div>
              <div className="card">
                <h3>Pending Analysis</h3>
                <div className="big-number">
                  {reviews.filter(r => !r.sentiment).length}
                </div>
                <div className="trend text-orange">Requires Attention</div>
              </div>
              <div className="card chart-card">
                <h3>Sentiment Ratio</h3>
                <div style={{ width: '100%', height: 120 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={sentimentData} innerRadius={35} outerRadius={50} paddingAngle={5} dataKey="value">
                        {sentimentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="middle" align="right" layout="vertical" iconSize={8}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="table-container">
              <h3>Recent Reviews</h3>
              <table>
                <thead>
                  <tr>
                    <th width="50">ID</th>
                    <th>Review Content</th>
                    <th width="120">Category</th>
                    <th width="120">Sentiment</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((r) => (
                    <tr key={r.id}>
                      <td className="text-gray">#{r.id}</td>
                      <td>{r.content}</td>
                      <td>
                        {r.category ? (
                          <span className={`badge category-${r.category.toLowerCase()}`}>
                            {r.category}
                          </span>
                        ) : <span className="dash">-</span>}
                      </td>
                      <td>
                        {r.sentiment === 'POSITIVE' && <span className="badge pos">Positive</span>}
                        {r.sentiment === 'NEGATIVE' && <span className="badge neg">Negative</span>}
                        {r.sentiment === 'NEUTRAL' && <span className="badge neu">Neutral</span>}
                        {!r.sentiment && <span className="badge pending">Pending</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* --- VIEW 2: ANALYTICS --- */}
        {activeTab === 'analytics' && (
          <div className="analytics-view">
            <div className="card" style={{height: '400px'}}>
              <h3 style={{marginBottom: '20px'}}>Feedback Category Distribution</h3>
              <p style={{marginBottom: '20px', color: '#94a3b8'}}>
                Which topics are users talking about most?
              </p>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff'}}
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  />
                  <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App