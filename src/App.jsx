import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownToLine, ArrowRight, Bell, BookOpen, Building2,
  CalendarCheck, Camera, Check, CheckCircle2, ChevronDown, ChevronRight, Clock3, Cpu,
  Download, Eye, FileText, GraduationCap, LayoutDashboard, LockKeyhole, LogOut, Mail,
  Menu, Plus, QrCode, Search, ScanFace, Settings, ShieldCheck, UserPlus, Users, X,
} from "lucide-react";
import { api } from "./api";

const demoStudents = [
  { _id: "demo-1", name: "Ava Thompson", rollNumber: "SA24001", department: "Computer Science", status: "present", percent: 96 },
  { _id: "demo-2", name: "Noah Williams", rollNumber: "SA24002", department: "Computer Science", status: "present", percent: 91 },
  { _id: "demo-3", name: "Sophia Chen", rollNumber: "SA24003", department: "Information Technology", status: "late", percent: 78 },
  { _id: "demo-4", name: "Liam Johnson", rollNumber: "SA24004", department: "Computer Science", status: "absent", percent: 68 },
  { _id: "demo-5", name: "Mia Rodriguez", rollNumber: "SA24005", department: "Data Science", status: "present", percent: 94 },
];

const demoSubjects = [
  { _id: "CS-301", code: "CS-301", name: "Mathematics", department: "Computer Science" },
  { _id: "CS-305", code: "CS-305", name: "Data Structures", department: "Computer Science" },
  { _id: "CS-310", code: "CS-310", name: "Database Systems", department: "Information Technology" },
  { _id: "CS-315", code: "CS-315", name: "Software Engineering", department: "Data Science" },
];

const demoSessions = [
  { _id: "demo-session", subjectId: "CS-305", department: "Computer Science", startsAt: new Date().toISOString(), status: "active" },
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "faculty", "student"] },
  { id: "students", label: "Students", icon: Users, roles: ["admin", "faculty"] },
  { id: "faculty", label: "Faculty", icon: GraduationCap, roles: ["admin"] },
  { id: "academics", label: "Departments & subjects", icon: Building2, roles: ["admin"] },
  { id: "attendance", label: "Attendance", icon: CalendarCheck, roles: ["admin", "faculty", "student"] },
  { id: "reports", label: "Reports", icon: Activity, roles: ["admin", "faculty", "student"] },
];

const titles = {
  dashboard: ["Dashboard", "Your attendance at a glance"],
  students: ["Students", "Manage the student directory"],
  faculty: ["Faculty", "Manage teaching staff"],
  academics: ["Departments & subjects", "Organize your academic structure"],
  attendance: ["Attendance", "Take attendance and review session records"],
  reports: ["Reports & analytics", "Explore attendance performance"],
  settings: ["Settings", "Your account and preferences"],
};

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
}

function dateLabel(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function Status({ value }) {
  const status = (value || "unknown").toLowerCase();
  return <span className={`status ${status}`}>{status}</span>;
}

function Landing({ onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const navItems = [
    ["Home", "home"], ["About Us", "about"], ["Features", "features"],
    ["How It Works", "how-it-works"], ["User Roles", "roles"],
    ["AI Technology", "ai-technology"], ["Attendance Analytics", "analytics"],
    ["Security & Privacy", "security"], ["FAQ", "faq"], ["Contact Us", "contact"],
  ];
  const features = [
    { icon: ScanFace, title: "AI Face Recognition", text: "Identify enrolled students using face recognition technology.", image: "https://images.openai.com/static-rsc-4/ybsH0aN9IORwmuIUl8LlJv5zGNvOu5d8epjbzgpoOm1kRU8COszCbknFy35bGuea5KRo7pAiQIWh_6jNzWkf27UY6qysutuQa0MglESIUTjHUsJ4p-_lteqjbcsa5n-1i5vAPuJnSYvuHdoAw_PYhlKn1lggvzteH9MqXfOMFwk?purpose=inline" },
    { icon: Camera, title: "Live Attendance", text: "Monitor attendance sessions and recognition results.", image: "https://images.openai.com/static-rsc-4/PvF2NpZ5R0ap8IOVJmCPQMjoLzsmFlwXJXQMhT-n-iRKNGlMdA0iXEB_ijdR6kRjVwbi7xOiCVhqhvhz7VfZwfrWcXq2bOQ2Bp1TerTIUMtA-HcZMk5jTjkeultDrHNbUf5K6jchVAs8s47489rtF2QrCbNxjMEhT6YeiEkZ8RI?purpose=inline" },
    { icon: Activity, title: "Smart Analytics", text: "View attendance percentages, trends and statistics.", image: "https://images.openai.com/static-rsc-4/K_B-IritSB8LrMwLo3jX5juoi91ItRovk4ptX7c6KcL4BjZFvhLb2_-ONHbNX2mmX0i-Ab_PirNrCfnopalkRezJaJmmcVlG0F2K1lZbhrEMTJmQ8nMIidCH0zMzJzqQBku46ex6gmCpoR7qodOmzPwgUfzuZNuHu_G4JXUNbBA4RHVnemkedRXwU9v16?purpose=inline" },
    { icon: LockKeyhole, title: "Secure Data Management", text: "Protect user accounts and attendance information.", image: "https://images.openai.com/static-rsc-4/X_B-IritSB8LrMwLo3jX5juoi91ItRovk4ptX7c6KcL4BjZFvhLb2_-ONHbNX2mmX0i-Ab_PirNrCfnopalkRezJaJmmcVlG0F2K1lZbhrEMTJmQ8nMIidCH0zMzJzqQBku46ex6gmCpoR7qodOmzPwgUfzuZNuHu_G4JXUNbBA4RHVnemkedRXwU9v16?purpose=inline" },
  ];
  const faqs = [
    ["What is SmartAttend AI?", "SmartAttend AI is an intelligent attendance management system that uses AI and face recognition to support attendance recording."],
    ["Who can use this platform?", "Administrators, faculty members and students can use the platform with their respective permissions."],
    ["Does the system support webcam attendance?", "Yes. It is designed to support laptop webcams and external USB webcams."],
    ["Can faculty correct attendance?", "Yes. Faculty can review recognition results and manually correct attendance records."],
    ["Can students check their attendance?", "Yes. Students can view attendance percentages, subject-wise records and attendance history."],
  ];

  function navigate(event, id) {
    event.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="marketing-page">
      <header className="marketing-nav">
        <a className="marketing-brand" href="#home" onClick={(event) => navigate(event, "home")}><span><ScanFace size={21} /></span>SmartAttend <b>AI</b></a>
        <button className="marketing-menu" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation"><Menu size={21} /></button>
        <nav className={menuOpen ? "open" : ""} aria-label="Website navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={(event) => navigate(event, id)}>{label}</a>)}
          <button type="button" onClick={onLogin}>Login</button>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="hero-badge"><span /> AI-powered attendance platform</div>
            <h1>Smart Attendance.<br /><em>Smarter Education.</em></h1>
            <p>An intelligent attendance management platform that simplifies classroom attendance using AI-powered face recognition, real-time monitoring and advanced analytics.</p>
            <div className="hero-actions">
              <button className="hero-primary" type="button" onClick={onLogin}>Get Started <ArrowRight size={17} /></button>
              <a className="hero-secondary" href="#features" onClick={(event) => navigate(event, "features")}>Explore Features</a>
              <button className="hero-login" type="button" onClick={onLogin}>Login to Dashboard</button>
            </div>
          </div>
          <div className="hero-visual" aria-label="Smart attendance dashboard preview">
            <div className="visual-glow" />
            <div className="camera-card">
              <div className="camera-card-header"><span><i /> LIVE SESSION</span><b>CS-305</b></div>
              <div className="face-frame"><div className="face-head" /><div className="face-body" /><span className="scan-line" /><span className="corner top-left" /><span className="corner top-right" /><span className="corner bottom-left" /><span className="corner bottom-right" /></div>
              <div className="recognition-result"><span className="result-avatar">AT</span><div><strong>Ava Thompson</strong><small>98% match</small></div><CheckCircle2 size={18} /></div>
            </div>
            <div className="floating-stat"><span><Users size={17} /></span><div><strong>425</strong><small>Present today</small></div></div>
          </div>
        </section>

        <section className="marketing-section about-section" id="about">
          <div className="marketing-kicker">ABOUT SMARTATTEND AI</div>
          <div className="about-grid">
            <h2>Attendance that works <em>at the speed of learning.</em></h2>
            <div><p>SmartAttend AI brings reliable student recognition, instant session tracking and meaningful academic insights into one secure platform.</p><p>Designed for administrators, faculty and students, it reduces manual work while keeping faculty in control of every verified result.</p></div>
          </div>
        </section>

        <section className="marketing-section feature-section" id="features">
          <div className="section-heading"><div><div className="marketing-kicker">CORE FEATURES</div><h2>Everything you need for <em>smart attendance</em></h2></div><p>From face recognition to actionable reports, all essential attendance workflows are available in one platform.</p></div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text, image }) => <article className="feature-card" key={title}><div className="feature-image"><img src={image} alt="" /><span><Icon size={20} /></span></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="capability-list">
            {["QR-based attendance as an optional alternative", "Manual attendance entry", "Duplicate attendance prevention", "Student profile management", "Faculty and department management", "Subject-wise attendance tracking", "Attendance history", "Low-attendance notifications", "PDF and Excel reports", "Search and filtered records", "Monthly and weekly summaries"].map((item) => <span key={item}><Check size={14} /> {item}</span>)}
          </div>
        </section>

        <section className="marketing-section how-section" id="how-it-works">
          <div className="section-heading centered"><div><div className="marketing-kicker">HOW IT WORKS</div><h2>From classroom to verified record</h2></div></div>
          <div className="process-grid">
            {[["01", "Create Session", "Faculty starts a subject-specific attendance session."], ["02", "Capture Frames", "The webcam captures frames for face detection."], ["03", "Recognize Faces", "AI compares embeddings and identifies students."], ["04", "Verify & Save", "Faculty reviews results and saves verified attendance."]].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="marketing-section roles-section" id="roles">
          <div className="section-heading"><div><div className="marketing-kicker">USER ROLES</div><h2>Built for every part of the campus</h2></div></div>
          <div className="role-grid">
            {[{ icon: ShieldCheck, title: "Administrator", text: "Departments, faculty, academic years, audit logs and system settings.", items: ["Department management", "Faculty management", "Audit logs"] }, { icon: GraduationCap, title: "Faculty", text: "Create sessions, run live recognition and verify attendance changes.", items: ["Create session", "Live camera", "Attendance correction"] }, { icon: Users, title: "Student", text: "Track personal attendance, subject statistics and important alerts.", items: ["Attendance calendar", "Subject statistics", "Low-attendance alerts"] }].map(({ icon: Icon, title, text, items }) => <article key={title}><div className="role-icon"><Icon size={23} /></div><h3>{title}</h3><p>{text}</p><ul>{items.map((item) => <li key={item}><ChevronRight size={14} /> {item}</li>)}</ul></article>)}
          </div>
        </section>

        <section className="marketing-section technology-section" id="ai-technology">
          <div className="technology-copy"><div className="marketing-kicker">AI TECHNOLOGY</div><h2>Intelligent Face Recognition System</h2><p>SmartAttend AI uses computer vision to support automated attendance recording.</p>
            <ol>{["Register student information.", "Capture and enroll the student's face with consent.", "Start the attendance session.", "Capture camera frames.", "Detect faces using OpenCV and YuNet.", "Generate and compare face embeddings using SFace.", "Display recognition results for faculty verification.", "Save verified attendance records in MongoDB."].map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol>
            <div className="ai-warning"><Eye size={18} /><p><strong>Faculty review is required.</strong> Face recognition can make mistakes. Manual verification helps correct uncertain results. Basic face matching alone does not prove liveness or prevent every spoofing attempt.</p></div>
          </div>
          <div className="technology-visual"><div className="tech-orbit orbit-one" /><div className="tech-orbit orbit-two" /><div className="tech-core"><Cpu size={42} /><span>YuNet + SFace</span></div><span className="tech-tag tag-one">Face detection</span><span className="tech-tag tag-two">Embedding</span><span className="tech-tag tag-three">MongoDB</span></div>
        </section>

        <section className="marketing-section analytics-section" id="analytics">
          <div className="section-heading"><div><div className="marketing-kicker">ATTENDANCE ANALYTICS</div><h2>Understand Attendance Performance</h2></div><p>Replace illustrative values with live database data.</p></div>
          <div className="analytics-grid">
            {[["500", "Total Students", Users], ["87%", "Average Attendance", Activity], ["425", "Present Today", CheckCircle2], ["75", "Absent Today", AlertTriangle]].map(([value, label, Icon]) => <article key={label}><Icon size={19} /><strong>{value}</strong><span>{label}</span></article>)}
          </div>
          <div className="analytics-details"><div><h3>Analytics available</h3>{["Subject-wise attendance", "Monthly attendance trends", "Students below the required attendance threshold", "Weekly attendance summaries"].map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div><div className="trend-chart"><div className="trend-bars">{[68, 76, 72, 84, 79, 91, 87].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div><div className="trend-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div>
        </section>

        <section className="marketing-section security-section" id="security">
          <div className="security-card"><div className="security-heading"><span><ShieldCheck size={26} /></span><div><div className="marketing-kicker">SECURITY & PRIVACY</div><h2>Privacy, Security and Reliability</h2></div></div><p>SmartAttend AI is designed with responsible biometric data handling in mind.</p><div className="security-grid">{["Consent-based face enrollment", "Secure login and role-based access", "JWT-based authentication", "Protected API endpoints", "Restricted access to student information", "Secure storage of face embeddings", "Manual verification of uncertain recognition", "Attendance correction and audit history", "Secure environment-variable management"].map((item) => <span key={item}><ShieldCheck size={15} /> {item}</span>)}</div></div>
        </section>

        <section className="marketing-section faq-section" id="faq">
          <div className="section-heading centered"><div><div className="marketing-kicker">FAQ</div><h2>Frequently Asked Questions</h2></div></div>
          <div className="faq-list">{faqs.map(([question, answer], index) => <article className={openFaq === index ? "open" : ""} key={question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><span className="faq-plus">{openFaq === index ? "−" : "+"}</span></button>{openFaq === index && <p>{answer}</p>}</article>)}</div>
        </section>

        <section className="marketing-section contact-section" id="contact">
          <div><div className="marketing-kicker">CONTACT US</div><h2>Get in Touch</h2><p>Have questions about SmartAttend AI? Contact our project team for information and support.</p><div className="contact-details"><span><b>Project</b> SmartAttend AI</span><span><b>Department</b> Computer Science and Engineering</span><span><b>Institution</b> [Your College Name]</span><span><b>Email</b> [Your Project Email]</span><span><b>Support</b> Project Development Team</span></div></div>
          <div className="contact-card"><Mail size={24} /><h3>Project Support</h3><p>Request a demo or discuss the project with the development team.</p><button type="button" onClick={onLogin}>Open Dashboard <ArrowRight size={16} /></button></div>
        </section>
      </main>

      <footer className="marketing-footer"><a className="marketing-brand" href="#home" onClick={(event) => navigate(event, "home")}><span><ScanFace size={21} /></span>SmartAttend <b>AI</b></a><p>Smart Attendance. Smarter Education.</p><button type="button" onClick={onLogin}>Login to Dashboard</button></footer>
    </div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@smartattend.ai");
  const [password, setPassword] = useState("Admin@123");
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      if (result.user.role !== role) {
        throw new Error(`This account has the ${result.user.role} role, not ${role}.`);
      }
      localStorage.setItem("smartattend_token", result.accessToken);
      onLogin(result.user, false);
    } catch (err) {
      setError(`${err.message}. Or use the demo account to explore the interface.`);
    } finally {
      setLoading(false);
    }
  }

  function useDemo() {
    const names = { admin: "Amelia King", faculty: "Dr. Sarah Miller", student: "Ava Thompson" };
    onLogin({ id: `demo-${role}`, name: names[role], email, role }, true);
  }

  return (
    <main className="login-page">
      <section className="login-brand">
        <div className="login-brand-mark"><GraduationCap size={28} /></div>
        <h1>SmartAttend <span>AI</span></h1>
        <p>Intelligent attendance. Less paperwork. Better insights.</p>
        <div className="login-proof"><span><ShieldCheck size={16} /> Secure role-based access</span><span><ScanFace size={16} /> YuNet + SFace recognition</span></div>
      </section>
      <section className="login-card">
        <div className="role-picker">
          {["admin", "faculty", "student"].map((item) => (
            <button key={item} className={role === item ? "active" : ""} onClick={() => setRole(item)} type="button">{item}</button>
          ))}
        </div>
        <p className="panel-kicker">SMARTATTEND PORTAL</p>
        <h2>Welcome back</h2>
        <p className="login-subtitle">Sign in to your {role} account</p>
        <form onSubmit={submit}>
          <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {error && <div className="login-error" role="alert">{error}</div>}
          <button className="login-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"} <ArrowRight size={15} /></button>
        </form>
        <div className="login-divider"><span>or</span></div>
        <button className="demo-button" onClick={useDemo} type="button">Explore with demo account</button>
        <small className="login-note">Demo data stays in this browser and is not saved to the database.</small>
      </section>
    </main>
  );
}

function Metric({ icon: Icon, tone, label, value, detail }) {
  return <article className="metric-card">
    <div className={`metric-icon ${tone}`}><Icon size={19} /></div>
    <div className="metric-copy"><span>{label}</span><strong>{value}</strong></div>
    <small className={tone}>{detail}</small>
  </article>;
}

function SectionTitle({ eyebrow, title, subtitle, action }) {
  return <div className="section-title">
    <div><p className="panel-kicker">{eyebrow}</p><h2>{title}</h2>{subtitle && <p className="section-subtitle">{subtitle}</p>}</div>
    {action}
  </div>;
}

function ChartPanel({ student = false }) {
  const values = student ? [84, 88, 86, 92, 91, 95, 93] : [89, 94, 91, 96, 93, 90, 95];
  return <article className="panel chart-panel">
    <SectionTitle eyebrow="ATTENDANCE ANALYTICS" title={student ? "My attendance" : "Attendance trend"} subtitle="Attendance rate over the last 7 days" action={<select aria-label="Chart period"><option>Last 7 days</option><option>Last 30 days</option></select>} />
    <div className="chart-legend"><span><i /> Attendance rate</span><span className="chart-range">Target: 75%</span></div>
    <div className="chart">
      <div className="chart-guides"><i /><i /><i /><i /></div>
      {values.map((value, index) => <div className="bar-column" key={index}>
        <div className={`bar ${index === values.length - 1 ? "today" : ""}`} style={{ height: `${value * 1.7}px` }}><span>{value}%</span></div>
        <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</small>
      </div>)}
    </div>
  </article>;
}

function ClassSummary({ user, subjects, setView }) {
  const data = subjects.length ? subjects : demoSubjects;
  return <article className="panel class-panel">
    <SectionTitle eyebrow={user.role === "student" ? "MY CLASSES" : "ACADEMICS"} title={user.role === "student" ? "Subject attendance" : "Class summary"} action={<button className="text-button" onClick={() => setView("attendance")}>View all <ArrowRight size={13} /></button>} />
    <div className="class-list">
      {data.slice(0, 4).map((subject, index) => <button className="class-row" key={subject._id || subject.code} onClick={() => setView("attendance")}>
        <span className={`class-color color-${index}`} />
        <span><strong>{subject.name}</strong><small>{subject.code || subject.department}</small></span>
        <span className="class-rate"><strong>{[96, 91, 94, 78][index % 4]}%</strong><small>{user.role === "student" ? "attendance" : "today"}</small></span>
      </button>)}
    </div>
  </article>;
}

function RecentActivity({ students, setView }) {
  return <article className="panel activity-panel">
    <SectionTitle eyebrow="LATEST UPDATES" title="Recent student activity" action={<button className="primary-button" onClick={() => setView("attendance")}><Camera size={14} /> Take attendance</button>} />
    <div className="table-wrap"><table>
      <thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Attendance</th><th>Status</th></tr></thead>
      <tbody>{students.slice(0, 5).map((student) => <tr key={student._id || student.rollNumber}>
        <td><div className="student-cell"><span className="student-avatar">{initials(student.name)}</span>{student.name}</div></td>
        <td>{student.rollNumber || "—"}</td><td>{student.department || "—"}</td>
        <td>{student.percent ?? "—"}{student.percent != null ? "%" : ""}</td><td><Status value={student.status} /></td>
      </tr>)}</tbody>
    </table></div>
  </article>;
}

function Dashboard({ user, demo, setView, students, subjects }) {
  const [summary, setSummary] = useState(null);
  const [studentRecords, setStudentRecords] = useState([]);
  const [studentLoadError, setStudentLoadError] = useState("");
  useEffect(() => {
    if (!demo && user.role !== "student") api("/api/dashboard").then(setSummary).catch(() => setSummary(null));
  }, [demo, user.role]);
  useEffect(() => {
    if (user.role !== "student" || demo) return;
    api("/api/attendance/mine").then(setStudentRecords).catch((err) => setStudentLoadError(err.message));
  }, [demo, user.role]);

  const attendedCount = studentRecords.filter((record) => record.status === "present" || record.status === "late").length;
  const absentCount = studentRecords.filter((record) => record.status === "absent").length;
  const studentRate = studentRecords.length ? Math.round(attendedCount / studentRecords.length * 100) : 0;

  const metrics = user.role === "student"
    ? [
        { icon: CheckCircle2, tone: "green", label: "Attendance rate", value: demo ? "92%" : studentRecords.length ? `${studentRate}%` : "—", detail: `${demo ? "Above" : studentRate >= 75 ? "Above" : "Below"} 75% requirement` },
        { icon: CalendarCheck, tone: "blue", label: "Classes attended", value: demo ? "46" : attendedCount, detail: demo ? "Out of 50 sessions" : `${studentRecords.length} recorded sessions` },
        { icon: Clock3, tone: "amber", label: "Late arrivals", value: demo ? "3" : studentRecords.filter((record) => record.status === "late").length, detail: "This semester" },
        { icon: AlertTriangle, tone: "rose", label: "Absences", value: demo ? "4" : absentCount, detail: "Keep your progress up" },
      ]
    : [
        { icon: Users, tone: "green", label: "Total students", value: summary?.totalStudents ?? (demo ? "248" : "—"), detail: "Registered learners" },
        { icon: CalendarCheck, tone: "blue", label: "Present today", value: summary?.presentToday ?? (demo ? "231" : "—"), detail: `${summary?.attendanceRate ?? (demo ? "93.1" : "—")}% attendance` },
        { icon: Clock3, tone: "amber", label: "Active sessions", value: summary?.activeSessions ?? (demo ? "6" : "—"), detail: "Sessions in progress" },
        { icon: AlertTriangle, tone: "rose", label: "Absent today", value: summary?.absentToday ?? (demo ? "9" : "—"), detail: "Review attendance" },
      ];

  return <>
    <div className="metrics">{metrics.map((metric) => <Metric key={metric.label} {...metric} />)}</div>
    <div className="dashboard-grid"><ChartPanel student={user.role === "student"} /><ClassSummary user={user} subjects={subjects} setView={setView} /></div>
    {user.role !== "student" && <RecentActivity students={students} setView={setView} />}
    {studentLoadError && <div className="inline-error" role="alert">Could not load your attendance: {studentLoadError}</div>}
    {user.role === "student" && <LowAttendanceCard percentage={demo ? 92 : studentRecords.length ? studentRate : null} />}
  </>;
}

function LowAttendanceCard({ percentage }) {
  return <article className="panel low-attendance">
    <div className="low-icon"><AlertTriangle size={18} /></div>
    <div><strong>{percentage == null ? "Attendance summary" : percentage < 75 ? "Attendance needs attention" : "Stay on track"}</strong><p>{percentage == null ? "No attendance records have been recorded yet." : percentage < 75 ? `Your attendance is ${percentage}%, below the minimum 75% requirement. Attend upcoming classes to improve it.` : `Your attendance is ${percentage}%, above the minimum 75% requirement. Keep attending to maintain your progress.`}</p></div>
    <span className="attendance-target">75% required</span>
  </article>;
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    function onKeyDown(event) { if (event.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-header"><h2 id="modal-title">{title}</h2><button className="icon-close" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
      {children}
    </section>
  </div>;
}

function StudentPage({ demo, canManage, query, setQuery }) {
  const [students, setStudents] = useState(demo ? demoStudents : []);
  const [modal, setModal] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(!demo);
  const [uploadingFace, setUploadingFace] = useState("");

  const load = useCallback(async () => {
    if (demo) { setStudents(demoStudents); setLoading(false); return; }
    try { setStudents(await api("/api/students")); setError(""); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [demo]);

  useEffect(() => { load(); }, [load]);

  async function createStudent(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const student = {
      name: data.get("name"), email: data.get("email"), rollNumber: data.get("rollNumber"),
      department: data.get("department"), password: data.get("password"),
    };
    try {
      if (demo) {
        setStudents((current) => [...current, { ...student, _id: `demo-${Date.now()}`, status: "present", percent: 0 }]);
      } else {
        await api("/api/students", { method: "POST", body: JSON.stringify(student) });
        await load();
      }
      setNotice("Student added successfully.");
      setModal(false);
    } catch (err) { setError(err.message); }
  }

  async function registerFace(student, file) {
    if (!file) return;
    setUploadingFace(student._id);
    setError("");
    try {
      if (demo) {
        setStudents((current) => current.map((item) => item._id === student._id ? { ...item, faceRegistered: true } : item));
      } else {
        const image = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error("Could not read the selected image."));
          reader.readAsDataURL(file);
        });
        const form = new FormData();
        form.append("image", image);
        await api(`/api/students/${encodeURIComponent(student._id)}/face`, { method: "POST", body: form });
        await load();
      }
      setNotice(`Face profile registered for ${student.name}.`);
    } catch (err) { setError(err.message); }
    finally { setUploadingFace(""); }
  }

  const filtered = students.filter((student) => `${student.name} ${student.email} ${student.rollNumber} ${student.department}`.toLowerCase().includes(query.toLowerCase()));

  return <article className="panel page-panel">
    <SectionTitle eyebrow="DIRECTORY" title="Student management" subtitle={`${students.length} students in the directory`} action={canManage && <button className="primary-button" onClick={() => { setError(""); setModal(true); }}><UserPlus size={14} /> Add student</button>} />
    <div className="page-toolbar"><label className="search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, roll number or department" /></label><span className="toolbar-count">{filtered.length} results</span></div>
    {error && <div className="inline-error" role="alert">{error}</div>}{notice && <div className="inline-success" role="status">{notice}</div>}
    <div className="table-wrap"><table><thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Attendance</th><th>Face profile</th></tr></thead>
      <tbody>{loading ? <tr><td colSpan="5" className="empty-state">Loading students…</td></tr> : filtered.map((student) => <tr key={student._id || student.rollNumber}>
        <td><div className="student-cell"><span className="student-avatar">{initials(student.name)}</span><span>{student.name}<small className="table-secondary">{student.email}</small></span></div></td>
        <td>{student.rollNumber || "—"}</td><td>{student.department}</td><td><Status value={student.percent < 75 ? "absent" : "present"} /> {student.percent ?? "—"}{student.percent != null ? "%" : ""}</td>
        <td><label className={`face-action ${student.faceEmbedding || student.faceRegistered ? "registered" : ""}`}>
          <ScanFace size={13} />{uploadingFace === student._id ? "Uploading…" : student.faceEmbedding || student.faceRegistered ? "Update face" : "Register face"}
          <input type="file" accept="image/*" disabled={uploadingFace === student._id} onChange={(event) => registerFace(student, event.target.files?.[0])} aria-label={`Register face for ${student.name}`} />
        </label></td>
      </tr>)}
      {!loading && filtered.length === 0 && <tr><td colSpan="5" className="empty-state">No students match that search.</td></tr>}</tbody>
    </table></div>
    {modal && <Modal title="Add a student" onClose={() => setModal(false)}>
      <form className="modal-form" onSubmit={createStudent}>
        <label>Full name<input name="name" required autoFocus /></label>
        <label>Email<input type="email" name="email" required /></label>
        <label>Roll number<input name="rollNumber" required /></label>
        <label>Department<input name="department" required /></label>
        {!demo && <label>Temporary password<input name="password" minLength="8" defaultValue="Student@123" required /></label>}
        <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={14} /> Add student</button></div>
      </form>
    </Modal>}
  </article>;
}

function AttendancePage({ user, demo, subjects }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraState, setCameraState] = useState("off");
  const [message, setMessage] = useState("Choose a session before starting attendance.");
  const [sessions, setSessions] = useState(demo ? demoSessions : []);
  const [subjectsState, setSubjectsState] = useState(demo ? demoSubjects : subjects);
  const [sessionId, setSessionId] = useState(demo ? "demo-session" : "");
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  const [newSessionOpen, setNewSessionOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const studentMode = user.role === "student";

  const loadSessions = useCallback(async () => {
    if (demo || studentMode) return;
    try {
      const [sessionRows, subjectRows] = await Promise.all([api("/api/sessions"), api("/api/subjects")]);
      setSessions(sessionRows);
      setSubjectsState(subjectRows);
      if (!sessionId && sessionRows.length) setSessionId(sessionRows[0]._id);
    } catch (err) { setError(err.message); }
  }, [demo, sessionId, studentMode]);

  const loadRecords = useCallback(async () => {
    if (studentMode) {
      if (demo) {
        setRecords(demoStudents.map((student, index) => ({ subject: demoSubjects[index % demoSubjects.length].name, status: student.status, markedAt: new Date().toISOString() })));
      } else {
        try { setRecords(await api("/api/attendance/mine")); } catch (err) { setError(err.message); }
      }
      return;
    }
    if (demo) {
      setRecords(demoStudents.map((student) => ({ studentId: student._id, name: student.name, rollNumber: student.rollNumber, status: student.status, source: "Demo data" })));
      return;
    }
    if (!sessionId) { setRecords([]); return; }
    try { setRecords(await api(`/api/sessions/${encodeURIComponent(sessionId)}/attendance`)); }
    catch (err) { setError(err.message); }
  }, [demo, sessionId, studentMode]);

  useEffect(() => { loadSessions(); }, [loadSessions]);
  useEffect(() => { loadRecords(); }, [loadRecords]);

  useEffect(() => () => {
    const stream = videoRef.current?.srcObject;
    stream?.getTracks().forEach((track) => track.stop());
  }, []);

  async function createSession(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      subjectId: data.get("subjectId"),
      department: data.get("department"),
      startsAt: new Date(data.get("startsAt")).toISOString(),
      durationMinutes: Number(data.get("durationMinutes")),
    };
    if (demo) {
      const next = { ...payload, _id: `demo-session-${Date.now()}`, status: "active" };
      setSessions((current) => [next, ...current]);
      setSessionId(next._id);
    } else {
      try {
        const next = await api("/api/sessions", { method: "POST", body: JSON.stringify(payload) });
        setSessions((current) => [next, ...current]);
        setSessionId(next._id);
      } catch (err) { setError(err.message); return; }
    }
    setNewSessionOpen(false);
    setMessage("Session created. Start the camera or mark attendance manually.");
  }

  async function startCamera() {
    if (!demo && !sessionId) { setMessage("Create or select an attendance session first."); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setCameraState("on");
      setMessage("Camera ready. Capture one face at a time for supervised attendance.");
    } catch {
      setCameraState("error");
      setMessage("Camera access failed. Allow camera access in browser settings and try again.");
    }
  }

  function stopCamera() {
    videoRef.current?.srcObject?.getTracks().forEach((track) => track.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraState("off");
    setMessage("Camera stopped.");
  }

  async function capture() {
    if (!videoRef.current || cameraState !== "on") return;
    const canvas = canvasRef.current;
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    const form = new FormData();
    form.append("sessionId", sessionId);
    form.append("image", canvas.toDataURL("image/jpeg", 0.85));
    setBusy(true);
    try {
      const result = await api("/api/attendance/recognize", { method: "POST", body: form });
      setMessage(result.duplicate ? `${result.name} is already marked present.` : result.recognized ? `${result.name} marked present.` : result.reason);
      if (result.recognized && !result.duplicate) await loadRecords();
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  }

  async function correctAttendance(student, status) {
    if (demo) {
      setRecords((current) => current.map((record) => record.studentId === student.studentId ? { ...record, status } : record));
      return;
    }
    try {
      await api(`/api/attendance/manual?sessionId=${encodeURIComponent(sessionId)}`, {
        method: "POST", body: JSON.stringify({ studentId: student.studentId, status }),
      });
      await loadRecords();
    } catch (err) { setError(err.message); }
  }

  const selected = sessions.find((session) => session._id === sessionId);
  const subjectName = (id) => subjectsState.find((subject) => subject._id === id || subject.code === id)?.name || id || "Class session";

  return <div className="attendance-page">
    {!studentMode && <div className="session-toolbar">
      <label className="session-select"><span>Attendance session</span><select value={sessionId} onChange={(event) => setSessionId(event.target.value)}><option value="">Select a session</option>{sessions.map((session) => <option key={session._id} value={session._id}>{subjectName(session.subjectId)} · {dateLabel(session.startsAt)}</option>)}</select></label>
      {user.role !== "student" && <button className="primary-button" onClick={() => setNewSessionOpen(true)}><Plus size={14} /> New session</button>}
    </div>}
    {error && <div className="inline-error" role="alert">{error}</div>}
    <div className="attendance-layout">
      {!studentMode && <article className="panel camera-panel">
        <SectionTitle eyebrow={selected ? "SESSION READY" : "LIVE SESSION"} title="Face recognition" subtitle={selected ? `${subjectName(selected.subjectId)} · ${selected.department}` : "Select or create a session to continue"} action={<span className={`live-state ${cameraState}`}>{cameraState === "on" ? "Camera live" : "Camera off"}</span>} />
        <div className="camera-stage"><video ref={videoRef} muted playsInline /><canvas ref={canvasRef} hidden />{cameraState !== "on" && <div className="camera-placeholder"><ScanFace size={48} /><strong>Ready to scan</strong><span>{message}</span></div>}</div>
        <div className="camera-actions">
          {cameraState === "on" ? <><button className="primary-button" onClick={capture} disabled={busy}><ScanFace size={14} />{busy ? "Checking…" : "Capture face"}</button><button className="secondary-button" onClick={stopCamera}>Stop camera</button></> : <button className="primary-button" onClick={startCamera}><Camera size={14} /> Start camera</button>}
          <span className="camera-hint">Use a bright, front-facing view.</span>
        </div>
      </article>}
      <article className="panel recognized-panel">
        <SectionTitle eyebrow={studentMode ? "MY RECORDS" : "ATTENDANCE REGISTER"} title={studentMode ? "Attendance history" : "Session attendance"} subtitle={`${records.length} records`} />
        <div className="table-wrap"><table>
          <thead><tr>{studentMode ? <><th>Subject</th><th>Date</th><th>Status</th></> : <><th>Student</th><th>Source</th><th>Status</th><th>Correct</th></>}</tr></thead>
          <tbody>{records.map((record) => studentMode
            ? <tr key={`${record.sessionId}-${record.markedAt}`}><td>{record.subject}</td><td>{dateLabel(record.markedAt)}</td><td><Status value={record.status} /></td></tr>
            : <tr key={record.studentId}><td><div className="student-cell"><span className="student-avatar">{initials(record.name)}</span><span>{record.name}<small className="table-secondary">{record.rollNumber}</small></span></div></td><td>{record.source || "Manual"}</td><td><Status value={record.status} /></td><td><select className="small-select" value={record.status} onChange={(event) => correctAttendance(record, event.target.value)} aria-label={`Correct attendance for ${record.name}`}><option value="present">Present</option><option value="late">Late</option><option value="absent">Absent</option></select></td></tr>)}
          {!records.length && <tr><td colSpan={studentMode ? 3 : 4} className="empty-state">{studentMode ? "No attendance history yet." : "No attendance records for this session yet."}</td></tr>}</tbody>
        </table></div>
      </article>
    </div>
    {newSessionOpen && <Modal title="Create attendance session" onClose={() => setNewSessionOpen(false)}>
      <form className="modal-form" onSubmit={createSession}>
        <label>Subject<select name="subjectId" required>{(subjectsState.length ? subjectsState : demoSubjects).map((subject) => <option key={subject._id || subject.code} value={subject._id || subject.code}>{subject.name} ({subject.code})</option>)}</select></label>
        <label>Department<input name="department" defaultValue="Computer Science" required /></label>
        <label>Start time<input name="startsAt" type="datetime-local" defaultValue={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)} required /></label>
        <label>Duration in minutes<input name="durationMinutes" type="number" min="15" max="240" defaultValue="60" required /></label>
        <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setNewSessionOpen(false)}>Cancel</button><button type="submit" className="primary-button"><CalendarCheck size={14} /> Create session</button></div>
      </form>
    </Modal>}
  </div>;
}

function FacultyPage({ demo }) {
  const [faculty, setFaculty] = useState(demo ? [
    { _id: "f1", name: "Dr. Sarah Miller", email: "sarah@smartattend.edu", department: "Computer Science" },
    { _id: "f2", name: "Prof. James Wilson", email: "james@smartattend.edu", department: "Information Technology" },
  ] : []);
  const [modal, setModal] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!demo) api("/api/faculty").then(setFaculty).catch((err) => setError(err.message));
  }, [demo]);

  async function createFaculty(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = { name: data.get("name"), email: data.get("email"), department: data.get("department"), password: data.get("password") };
    try {
      if (demo) setFaculty((rows) => [...rows, { ...payload, _id: `demo-f-${Date.now()}` }]);
      else {
        const created = await api("/api/faculty", { method: "POST", body: JSON.stringify(payload) });
        setFaculty((rows) => [...rows, created]);
      }
      setNotice("Faculty member added.");
      setModal(false);
    } catch (err) { setError(err.message); }
  }

  return <article className="panel page-panel">
    <SectionTitle eyebrow="PEOPLE" title="Faculty management" subtitle={`${faculty.length} faculty members`} action={<button className="primary-button" onClick={() => setModal(true)}><UserPlus size={14} /> Add faculty</button>} />
    {error && <div className="inline-error">{error}</div>}{notice && <div className="inline-success">{notice}</div>}
    <div className="people-grid">{faculty.map((member) => <article className="person-card" key={member._id}><span className="student-avatar large">{initials(member.name)}</span><div><strong>{member.name}</strong><span>{member.email}</span><small>{member.department}</small></div><span className="role-chip">Faculty</span></article>)}</div>
    {modal && <Modal title="Add faculty member" onClose={() => setModal(false)}><form className="modal-form" onSubmit={createFaculty}>
      <label>Full name<input name="name" required autoFocus /></label><label>Email<input type="email" name="email" required /></label><label>Department<input name="department" required /></label>{!demo && <label>Temporary password<input name="password" defaultValue="Faculty@123" minLength="8" required /></label>}
      <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={14} /> Add faculty</button></div>
    </form></Modal>}
  </article>;
}

function AcademicsPage({ demo }) {
  const [departments, setDepartments] = useState(demo ? [{ name: "Computer Science", code: "CSE" }, { name: "Information Technology", code: "IT" }, { name: "Data Science", code: "DS" }] : []);
  const [subjects, setSubjects] = useState(demo ? demoSubjects : []);
  const [modal, setModal] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (demo) return;
    Promise.all([api("/api/departments"), api("/api/subjects")]).then(([d, s]) => { setDepartments(d); setSubjects(s); }).catch((err) => setError(err.message));
  }, [demo]);

  async function createItem(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const isDepartment = modal === "department";
    const payload = isDepartment
      ? { name: data.get("name"), code: data.get("code") }
      : { name: data.get("name"), code: data.get("code"), department: data.get("department") };
    try {
      if (!demo) await api(`/api/${isDepartment ? "departments" : "subjects"}`, { method: "POST", body: JSON.stringify(payload) });
      if (isDepartment) setDepartments((items) => [...items, payload]);
      else setSubjects((items) => [...items, { ...payload, _id: payload.code }]);
      setNotice(`${isDepartment ? "Department" : "Subject"} added.`);
      setModal("");
    } catch (err) { setError(err.message); }
  }

  return <div className="academics-grid">
    {error && <div className="inline-error">{error}</div>}{notice && <div className="inline-success">{notice}</div>}
    <article className="panel page-panel">
      <SectionTitle eyebrow="ORGANIZATION" title="Departments" subtitle={`${departments.length} departments`} action={<button className="primary-button" onClick={() => setModal("department")}><Plus size={14} /> Add department</button>} />
      <div className="department-list">{departments.map((department) => <div className="department-row" key={department.code}><span className="department-icon"><Building2 size={17} /></span><span><strong>{department.name}</strong><small>{department.code}</small></span><ChevronDown size={15} /></div>)}</div>
    </article>
    <article className="panel page-panel">
      <SectionTitle eyebrow="CURRICULUM" title="Subjects" subtitle={`${subjects.length} subjects`} action={<button className="primary-button" onClick={() => setModal("subject")}><Plus size={14} /> Add subject</button>} />
      <div className="subject-list">{subjects.map((subject) => <div className="subject-row" key={subject._id || subject.code}><span className="subject-icon"><BookOpen size={16} /></span><span><strong>{subject.name}</strong><small>{subject.code} · {subject.department}</small></span></div>)}</div>
    </article>
    {modal && <Modal title={`Add ${modal}`} onClose={() => setModal("")}><form className="modal-form" onSubmit={createItem}>
      <label>Name<input name="name" required autoFocus /></label><label>Code<input name="code" required /></label>
      {modal === "subject" && <label>Department<select name="department" required>{departments.map((department) => <option key={department.code} value={department.name}>{department.name}</option>)}</select></label>}
      <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setModal("")}>Cancel</button><button type="submit" className="primary-button"><Plus size={14} /> Add {modal}</button></div>
    </form></Modal>}
  </div>;
}

function downloadCsv(rows, filename) {
  const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const csv = rows.map((row) => row.map(escape).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function ReportsPage({ user, demo }) {
  const [reports, setReports] = useState(demo ? [
    { sessionId: "S-2418", subject: "Mathematics", department: "Computer Science", date: new Date().toISOString(), present: 24, recorded: 25, attendanceRate: 96 },
    { sessionId: "S-2417", subject: "Data Structures", department: "Computer Science", date: new Date(Date.now() - 86400000).toISOString(), present: 21, recorded: 23, attendanceRate: 91 },
    { sessionId: "S-2416", subject: "Database Systems", department: "Information Technology", date: new Date(Date.now() - 2 * 86400000).toISOString(), present: 32, recorded: 34, attendanceRate: 94 },
  ] : []);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!demo && user.role !== "student") api("/api/reports").then(setReports).catch((err) => setError(err.message));
    if (user.role === "student" && !demo) api("/api/attendance/mine").then((rows) => setReports(rows.map((row, index) => ({ sessionId: `session-${index}`, subject: row.subject, department: "My subjects", date: row.markedAt, present: row.status === "absent" ? 0 : 1, recorded: 1, attendanceRate: row.status === "absent" ? 0 : 100 })))).catch((err) => setError(err.message));
  }, [demo, user.role]);
  const filtered = reports.filter((report) => `${report.subject} ${report.department} ${report.sessionId}`.toLowerCase().includes(query.toLowerCase()));
  const average = reports.length ? Math.round(reports.reduce((sum, row) => sum + Number(row.attendanceRate || 0), 0) / reports.length) : 0;
  const low = reports.filter((report) => Number(report.attendanceRate) < 75).length;

  return <article className="panel page-panel">
    <SectionTitle eyebrow="ANALYTICS" title="Attendance reports" subtitle="Session-level attendance performance" action={<button className="primary-button" onClick={() => downloadCsv([["Subject", "Department", "Date", "Present", "Recorded", "Attendance rate"], ...filtered.map((row) => [row.subject, row.department, dateLabel(row.date), row.present, row.recorded, `${row.attendanceRate}%`])], "smartattend-report.csv")}><Download size={14} /> Export CSV</button>} />
    {error && <div className="inline-error">{error}</div>}
    <div className="report-cards"><div><span>Average attendance</span><strong>{reports.length ? `${average}%` : "—"}</strong><small>Across {reports.length} sessions</small></div><div><span>Attendance sessions</span><strong>{reports.length}</strong><small>Recorded in the system</small></div><div><span>Below 75% attendance</span><strong>{low}</strong><small>Sessions need review</small></div></div>
    <div className="page-toolbar"><label className="search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter by subject or department" /></label></div>
    <div className="table-wrap"><table><thead><tr><th>Subject</th><th>Department</th><th>Date</th><th>Present / recorded</th><th>Attendance</th></tr></thead><tbody>
      {filtered.map((row) => <tr key={row.sessionId}><td>{row.subject}</td><td>{row.department || "—"}</td><td>{dateLabel(row.date)}</td><td>{row.present} / {row.recorded}</td><td><span className={`report-rate ${row.attendanceRate < 75 ? "low" : ""}`}>{row.attendanceRate}%</span></td></tr>)}
      {!filtered.length && <tr><td className="empty-state" colSpan="5">No report records are available yet.</td></tr>}
    </tbody></table></div>
  </article>;
}

function SettingsPage({ user, demo }) {
  return <article className="panel page-panel settings-panel">
    <SectionTitle eyebrow="ACCOUNT" title="Account settings" subtitle="Your profile and application connection" />
    <div className="settings-profile"><span className="avatar large">{initials(user.name)}</span><div><strong>{user.name}</strong><span>{user.email}</span></div><span className="role-chip">{user.role}</span></div>
    <div className="settings-grid"><div><span>Authentication</span><strong>{demo ? "Demo account" : "JWT authenticated"}</strong></div><div><span>API server</span><strong>{import.meta.env.VITE_API_URL || "http://localhost:8000"}</strong></div><div><span>Face engine</span><strong>OpenCV · YuNet + SFace</strong></div><div><span>Privacy</span><strong>Images are processed for recognition only</strong></div></div>
    <p className="privacy-note"><ShieldCheck size={15} /> Face recognition is intended for supervised attendance. A face match is not a liveness guarantee; review any uncertain result manually.</p>
  </article>;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loginRequested, setLoginRequested] = useState(false);
  const [demo, setDemo] = useState(false);
  const [view, setView] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState(demoStudents);
  const [subjects, setSubjects] = useState(demoSubjects);

  useEffect(() => {
    const saved = sessionStorage.getItem("smartattend_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
        setDemo(sessionStorage.getItem("smartattend_demo") === "true");
      } catch {
        sessionStorage.removeItem("smartattend_user");
      }
    }
  }, []);

  useEffect(() => {
    if (!user || demo || user.role === "student") return;
    Promise.all([api("/api/students"), api("/api/subjects")]).then(([studentRows, subjectRows]) => {
      setStudents(studentRows);
      setSubjects(subjectRows);
    }).catch(() => {
      setStudents([]);
      setSubjects([]);
    });
  }, [demo, user]);

  function login(nextUser, isDemo) {
    if (isDemo) localStorage.removeItem("smartattend_token");
    setUser(nextUser);
    setDemo(isDemo);
    setView("dashboard");
    sessionStorage.setItem("smartattend_user", JSON.stringify(nextUser));
    sessionStorage.setItem("smartattend_demo", String(isDemo));
  }

  function logout() {
    sessionStorage.removeItem("smartattend_user");
    sessionStorage.removeItem("smartattend_demo");
    localStorage.removeItem("smartattend_token");
    setUser(null);
    setDemo(false);
  }

  if (!user) return loginRequested
    ? <Login onLogin={login} />
    : <Landing onLogin={() => setLoginRequested(true)} />;
  const allowedItems = navItems.filter((item) => item.roles.includes(user.role));
  const [heading, subtitle] = titles[view] || titles.dashboard;
  const goTo = (nextView) => { setView(nextView); setMenuOpen(false); };

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
      <button className="brand" onClick={() => goTo("dashboard")}><span className="brand-mark"><ScanFace size={20} /></span><span>SmartAttend <b>AI</b></span></button>
      <div className="workspace-label">WORKSPACE <ChevronDown size={12} /></div>
      <nav className="nav" aria-label="Main navigation">
        {allowedItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${view === item.id ? "active" : ""}`} onClick={() => goTo(item.id)}><Icon size={17} /><span>{item.label}</span>{view === item.id && <i />}</button>; })}
      </nav>
      <div className="sidebar-footer">
        <button className={`nav-item ${view === "settings" ? "active" : ""}`} onClick={() => goTo("settings")}><Settings size={17} /><span>Settings</span></button>
        <button className="profile" onClick={logout} title="Sign out"><span className="avatar">{initials(user.name)}</span><span className="profile-copy"><strong>{user.name}</strong><small>{demo ? "Demo account" : user.role}</small></span><LogOut size={15} /></button>
      </div>
    </aside>
    {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
    <main className="main">
      <header className="topbar">
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation"><Menu size={19} /></button>
        <div className="page-heading"><p>{new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</p><h1>{view === "dashboard" ? `Good morning, ${user.name.split(" ")[0]}` : heading}</h1><span>{view === "dashboard" ? (user.role === "student" ? "Here is your attendance progress." : `${subtitle} · ${user.role} workspace`) : subtitle}</span></div>
        <div className="topbar-actions">{user.role !== "student" && <label className="search"><Search size={16} /><input value={searchQuery} placeholder="Search students" onChange={(event) => { setSearchQuery(event.target.value); if (event.target.value) goTo("students"); }} /></label>}<button className="notification" aria-label="Notifications"><Bell size={17} /><span /></button><span className="topbar-avatar">{initials(user.name)}</span></div>
      </header>
      <section className="content">
        {demo && <div className="demo-banner"><span><Activity size={15} /> Demo workspace</span><small>Changes are for preview only and are not saved to MongoDB.</small></div>}
        {view === "dashboard" && <Dashboard user={user} demo={demo} setView={goTo} students={students} subjects={subjects} />}
        {view === "students" && <StudentPage demo={demo} canManage={user.role === "admin"} query={searchQuery} setQuery={setSearchQuery} />}
        {view === "faculty" && <FacultyPage demo={demo} />}
        {view === "academics" && <AcademicsPage demo={demo} />}
        {view === "attendance" && <AttendancePage user={user} demo={demo} subjects={subjects} />}
        {view === "reports" && <ReportsPage user={user} demo={demo} />}
        {view === "settings" && <SettingsPage user={user} demo={demo} />}
      </section>
    </main>
  </div>;
}
