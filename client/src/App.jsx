import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  Briefcase, LayoutDashboard, Search, Sparkles, FileText, WandSparkles,
  MessageSquareText, Building2, ClipboardCheck, Users, UserCircle, Settings,
  LogOut, Sun, Moon, Menu, MapPin, Bookmark, ArrowUpRight, TrendingUp,
  CheckCircle2, Upload, Bell
} from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import './App.css';

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const demoJobs = [
  { id: '1', title: 'Senior Frontend Engineer', company: 'Google', location: 'Bangalore / Remote', workMode: 'Hybrid', experience: '3-5 years', salary: '30-45 LPA', skills: ['React', 'TypeScript', 'JavaScript'], match: 92, posted: '2 hours ago' },
  { id: '2', title: 'Backend Developer', company: 'Razorpay', location: 'Bangalore', workMode: 'On-site', experience: '2-4 years', salary: '18-28 LPA', skills: ['Node.js', 'MongoDB', 'Express'], match: 86, posted: '5 hours ago' },
  { id: '3', title: 'Full Stack Engineer', company: 'Atlassian', location: 'Remote', workMode: 'Remote', experience: '3-5 years', salary: '28-40 LPA', skills: ['React', 'Node.js', 'AWS'], match: 78, posted: '1 day ago' },
];

const chartData = [
  { month: 'Jan', applications: 4 }, { month: 'Feb', applications: 7 },
  { month: 'Mar', applications: 6 }, { month: 'Apr', applications: 11 },
  { month: 'May', applications: 9 }, { month: 'Jun', applications: 16 },
];

function apiFetch(path, options = {}) {
  return fetch(`${API}${path}`, { credentials: 'include', ...options, headers: { 'Content-Type': 'application/json', ...options.headers } })
    .then(async response => {
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.message || 'Request failed');
      return body;
    });
}

function Logo() {
  return <div className="logo"><div className="logo-mark"><Briefcase size={18} /></div><span>Career<span>AI</span></span></div>;
}

function Shell({ children }) {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => document.documentElement.dataset.theme = dark ? 'dark' : 'light', [dark]);

  const nav = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/jobs', icon: Search, label: 'Find Jobs' },
    { to: '/recommended', icon: Sparkles, label: 'Recommended Jobs' },
    { to: '/resume', icon: FileText, label: 'Resume Analyzer' },
    { to: '/builder', icon: WandSparkles, label: 'Resume Builder' },
    { to: '/interviews', icon: MessageSquareText, label: 'Mock AI Interviews' },
    { to: '/experiences', icon: Building2, label: 'Interview Experiences' },
    { to: '/applications', icon: ClipboardCheck, label: 'Application Tracker' },
    { to: '/referrals', icon: Users, label: 'Referral Assistant' },
    { to: '/profile', icon: UserCircle, label: 'My Profile' },
  ];

  function logout() {
    localStorage.removeItem('careerai-token');
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Logo />
        <nav>{nav.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
            <Icon size={18} /><span>{label}</span>
          </NavLink>
        ))}</nav>
        <div className="sidebar-footer">
          <NavLink to="/settings"><Settings size={18} /><span>Settings</span></NavLink>
          <button onClick={logout}><LogOut size={18} /><span>Logout</span></button>
        </div>
      </aside>
      {open && <button className="overlay" onClick={() => setOpen(false)} aria-label="Close menu" />}
      <main>
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setOpen(true)}><Menu size={20} /></button>
          <div className="search-box"><Search size={17} /><input aria-label="Search" placeholder="Search jobs, companies, skills..." /></div>
          <div className="top-actions">
            <button className="icon-button" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button className="icon-button notification"><Bell size={18} /><i /></button>
            <div className="avatar">AK</div>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}

function PageTitle({ eyebrow, title, action }) {
  return <div className="page-title"><div>{eyebrow && <span>{eyebrow}</span>}<h1>{title}</h1></div>{action}</div>;
}

function Dashboard() {
  return <>
    <PageTitle eyebrow="Monday, 6 December" title="Welcome back, Akash" action={<button className="primary-button">Explore jobs <ArrowUpRight size={16} /></button>} />
    <div className="metrics-grid">
      <Metric label="Applications" value="24" change="+4 this month" icon={ClipboardCheck} color="purple" />
      <Metric label="ATS Score" value="78%" change="+12% improved" icon={TrendingUp} color="green" />
      <Metric label="Saved Jobs" value="12" change="3 new matches" icon={Bookmark} color="blue" />
      <Metric label="Interviews" value="5" change="1 scheduled" icon={MessageSquareText} color="orange" />
    </div>
    <div className="dashboard-grid">
      <section className="card chart-card">
        <div className="card-heading"><div><span>Application activity</span><h2>Monthly applications</h2></div><select aria-label="Period"><option>Last 6 months</option></select></div>
        <div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6c5ce7" stopOpacity=".28"/><stop offset="95%" stopColor="#6c5ce7" stopOpacity="0"/></linearGradient></defs><XAxis dataKey="month" axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="applications" stroke="#6c5ce7" strokeWidth={3} fill="url(#area)" /></AreaChart></ResponsiveContainer></div>
      </section>
      <section className="card ats-card">
        <div className="card-heading"><div><span>Resume health</span><h2>ATS compatibility</h2></div></div>
        <div className="score-ring"><div><strong>78</strong><small>/100</small></div></div>
        <div className="score-list"><p><CheckCircle2 size={15} /> Strong technical skills</p><p><CheckCircle2 size={15} /> Clean formatting</p><p className="warning"><span /> Add measurable impact</p></div>
      </section>
    </div>
    <section className="card job-section">
      <div className="card-heading"><div><span>Curated for you</span><h2>Recommended jobs</h2></div><NavLink className="text-link" to="/jobs">View all</NavLink></div>
      <div className="job-list">{demoJobs.map(job => <JobRow key={job.id} job={job} />)}</div>
    </section>
  </>;
}

function Metric({ label, value, change, icon: Icon, color }) {
  return <div className="metric card"><div className={`metric-icon ${color}`}><Icon size={20} /></div><div><span>{label}</span><strong>{value}</strong><small>{change}</small></div></div>;
}

function JobRow({ job }) {
  const [saved, setSaved] = useState(false);
  return <article className="job-row">
    <div className="company-logo">{job.company.slice(0, 1)}</div>
    <div className="job-main"><h3>{job.title}</h3><p>{job.company} · <MapPin size={13} /> {job.location}</p><div className="job-tags"><span>{job.workMode}</span><span>{job.experience}</span><span>{job.salary}</span></div></div>
    <div className="match"><strong>{job.match}%</strong><small>Match</small></div>
    <button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)} aria-label="Save job"><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>
  </article>;
}

function JobsPage() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const jobs = demoJobs.filter(job =>
    (!search || `${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase())) &&
    (!location || job.location.toLowerCase().includes(location.toLowerCase()))
  );
  return <>
    <PageTitle eyebrow="Discover opportunities" title="Find jobs" />
    <div className="filter-bar card">
      <div className="search-input"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, company or skill" /></div>
      <div className="search-input"><MapPin size={17} /><input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" /></div>
      <button className="primary-button">Search</button>
    </div>
    <section className="card job-section"><div className="job-list">{jobs.map(job => <JobRow key={job.id} job={job} />)}</div></section>
  </>;
}

function ResumePage() {
  const [file, setFile] = useState('');
  const [result, setResult] = useState(false);
  return <>
    <PageTitle eyebrow="AI-powered resume review" title="Resume analyzer" />
    <div className="two-column">
      <section className="card upload-card">
        <div className="upload-icon"><Upload size={26} /></div>
        <h2>Upload your resume</h2>
        <p>PDF or DOCX · maximum 5 MB</p>
        <label className="primary-button"><input type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files[0]?.name || '')} />Choose file</label>
        {file && <div className="file-name"><FileText size={16} /> {file}</div>}
        <button className="secondary-button" onClick={() => setResult(true)} disabled={!file}>Analyze resume</button>
      </section>
      {result ? <section className="card resume-result">
        <div className="card-heading"><div><span>Analysis complete</span><h2>ATS overview</h2></div><div className="mini-score">78</div></div>
        <div className="strength-grid">
          <div><h3>Strengths</h3><p><CheckCircle2 /> Clear technical skills</p><p><CheckCircle2 /> Well organized experience</p></div>
          <div><h3>Improve</h3><p><span /> Add measurable achievements</p><p><span /> Include role-specific keywords</p></div>
        </div>
      </section> : <section className="card empty-analysis"><WandSparkles size={36} /><h2>Your analysis will appear here</h2><p>Upload a resume to receive ATS and role-specific recommendations.</p></section>}
    </div>
  </>;
}

function ApplicationsPage() {
  const [applications, setApplications] = useState([
    { id: 1, company: 'Google', jobTitle: 'Frontend Engineer', status: 'Interview Scheduled', date: '05 Dec 2026' },
    { id: 2, company: 'Razorpay', jobTitle: 'Backend Developer', status: 'Applied', date: '03 Dec 2026' },
    { id: 3, company: 'Atlassian', jobTitle: 'Full Stack Engineer', status: 'Resume Shortlisted', date: '30 Nov 2026' },
  ]);
  function addApplication() {
    setApplications(items => [{ id: Date.now(), company: 'New Company', jobTitle: 'Software Engineer', status: 'Interested', date: 'Today' }, ...items]);
  }
  return <>
    <PageTitle eyebrow="Stay on top of every opportunity" title="Application tracker" action={<button className="primary-button" onClick={addApplication}>Add application</button>} />
    <div className="metrics-grid small">
      <Metric label="Total applications" value={applications.length} change="All time" icon={Briefcase} color="purple" />
      <Metric label="In progress" value="2" change="Active pipeline" icon={TrendingUp} color="blue" />
      <Metric label="Interviews" value="1" change="Upcoming" icon={MessageSquareText} color="orange" />
      <Metric label="Offers" value="0" change="Keep going" icon={CheckCircle2} color="green" />
    </div>
    <section className="card table-card"><table><thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Date</th></tr></thead><tbody>{applications.map(item => <tr key={item.id}><td><div className="table-company"><div className="company-logo small-logo">{item.company[0]}</div>{item.company}</div></td><td>{item.jobTitle}</td><td><span className="status">{item.status}</span></td><td>{item.date}</td></tr>)}</tbody></table></section>
  </>;
}

function SimplePage({ title, eyebrow, children }) {
  return <><PageTitle eyebrow={eyebrow} title={title} />{children}</>;
}

function InterviewPage() {
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState('');
  return <SimplePage eyebrow="Practice with realistic scenarios" title="Mock AI interview">
    {!started ? <div className="config-grid card">
      <label>Job role<select><option>Frontend Developer</option><option>Backend Developer</option><option>Full Stack Developer</option></select></label>
      <label>Category<select><option>React.js Interview</option><option>JavaScript Interview</option><option>System Design</option></select></label>
      <label>Difficulty<select><option>Medium</option><option>Easy</option><option>Hard</option></select></label>
      <label>Duration<select><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option></select></label>
      <button className="primary-button" onClick={() => setStarted(true)}>Start interview</button>
    </div> : <section className="card interview-card">
      <div className="interviewer"><div className="avatar">AI</div><div><strong>CareerAI Interviewer</strong><small>Question 1 of 8</small></div></div>
      <h2>How would you optimize a React application that renders a large, frequently updated list?</h2>
      <textarea value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Describe your approach..." />
      <div className="interview-actions"><button className="secondary-button">Request hint</button><button className="primary-button" disabled={!answer.trim()}>Submit answer</button></div>
    </section>}
  </SimplePage>;
}

function LoginPage({ isSignup = false }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password || (isSignup && (!form.fullName || form.password !== form.confirmPassword))) {
      setError('Please complete the form and confirm your password.');
      return;
    }
    setLoading(true);
    try {
      const path = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const body = await apiFetch(path, { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('careerai-token', body.data.token);
      navigate('/');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }
  return <div className="auth-page"><div className="auth-brand"><Logo /><div><span>Build a career with direction.</span><h1>Everything you need to land your next role.</h1></div></div><form className="auth-form card" onSubmit={submit}>
    <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2><p>{isSignup ? 'Start your career growth journey.' : 'Sign in to continue to CareerAI.'}</p>
    {isSignup && <label>Full name<input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></label>}
    <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
    <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
    {isSignup && <label>Confirm password<input type="password" value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} /></label>}
    {error && <div className="form-error">{error}</div>}
    <button className="primary-button" type="submit" disabled={loading}>{loading ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}</button>
    <span className="auth-switch">{isSignup ? 'Already have an account?' : 'New to CareerAI?'} <button type="button" onClick={() => navigate(isSignup ? '/login' : '/signup')}>{isSignup ? 'Sign in' : 'Create account'}</button></span>
  </form></div>;
}

function Protected({ children }) {
  return localStorage.getItem('careerai-token') ? children : <Navigate to="/login" replace />;
}

function ReferralPage() {
  const [message, setMessage] = useState('Hi Alex,\n\nI came across the Frontend Engineer role at Google and found it closely aligned with my experience in React.js and TypeScript.\n\nWould you be open to referring me for this opportunity? I would be happy to share my resume.');
  return <SimplePage eyebrow="Professional network" title="Referral assistant"><div className="two-column"><section className="card referral-list"><h2>Suggested professionals</h2>{['Alex Morgan · Engineering Manager', 'Priya Shah · Senior Frontend Engineer', 'Daniel Kim · Staff Software Engineer'].map(name => <div className="professional" key={name}><div className="avatar">{name[0]}</div><div><strong>{name.split(' · ')[0]}</strong><small>{name.split(' · ')[1]}</small></div><button className="secondary-button">Select</button></div>)}</section><section className="card message-card"><h2>Generated message</h2><textarea value={message} onChange={e => setMessage(e.target.value)} /><button className="primary-button" onClick={() => navigator.clipboard.writeText(message)}>Copy message</button></section></div></SimplePage>;
}

function Placeholder({ title, text = 'This module is ready to connect to your MongoDB and AI provider.' }) {
  return <SimplePage eyebrow="Career tools" title={title}><section className="card empty-analysis"><Sparkles size={36} /><h2>{text}</h2></section></SimplePage>;
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<LoginPage isSignup />} />
    <Route path="/*" element={<Protected><Shell><Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/jobs" element={<JobsPage />} />
      <Route path="/recommended" element={<JobsPage />} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="/builder" element={<Placeholder title="Resume builder" />} />
      <Route path="/interviews" element={<InterviewPage />} />
      <Route path="/experiences" element={<Placeholder title="Interview experiences" text="Explore candidate-submitted product-company interview experiences." />} />
      <Route path="/applications" element={<ApplicationsPage />} />
      <Route path="/referrals" element={<ReferralPage />} />
      <Route path="/profile" element={<Placeholder title="My profile" />} />
      <Route path="/settings" element={<Placeholder title="Settings" />} />
    </Routes></Shell></Protected>} />
  </Routes></BrowserRouter>;
}
