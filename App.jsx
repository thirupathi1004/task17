import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { Menu, X, Code, Plus, Trash2, Edit3, Briefcase, Users, Mail, Layers } from 'lucide-react';

// ==========================================
// 1. GLOBAL STATE MANAGEMENT (CONTEXT)
// ==========================================
const ProjectContext = createContext();

const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    { id: 1, title: "E-Commerce System", tech: "React, .NET Core", desc: "A robust online storefront with microservices backend." },
    { id: 2, title: "Cloud Analytics Dashboard", tech: "React, Azure Services", desc: "Real-time metrics tracking and monitoring application." }
  ]);

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  const updateProject = (id, updatedProject) => {
    setProjects(projects.map(p => p.id === id ? { ...updatedProject, id } : p));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

// ==========================================
// 2. LAYOUT COMPONENTS (NAVBAR & FOOTER)
// ==========================================
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyle = ({ isActive }) => 
    isActive ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1" : "text-gray-600 hover:text-blue-600 transition";

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
          <Code size={24} /> <span>DevEngine</span>
        </Link>
        <div className="hidden md:flex gap-8">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} className={activeStyle}>{link.name}</NavLink>
          ))}
        </div>
        <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 shadow-inner">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} className={activeStyle} onClick={() => setIsOpen(false)}>{link.name}</NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-8 mt-12 border-t border-gray-800">
    <div className="container mx-auto px-6 text-center">
      <p>© {new Date().getFullYear()} DevEngine Single Page App Assignment. Built with React & Tailwind.</p>
    </div>
  </footer>
);

// ==========================================
// 3. PAGE COMPONENTS (5 MANDATORY MENUS)
// ==========================================

// --- PAGE 1: HOME ---
const Home = () => (
  <div className="text-center py-16 max-w-3xl mx-auto space-y-6">
    <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
      Building Responsive <span className="text-blue-600">React Architectures</span>
    </h1>
    <p className="text-xl text-gray-600 leading-relaxed">
      Welcome to this live laboratory demonstration. This platform showcases SPA routing, contextual state trees, live third-party API rendering, and mock persistence processing.
    </p>
    <div className="flex justify-center gap-4 pt-4">
      <Link to="/projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-md">
        Explore Operations Hub
      </Link>
      <Link to="/contact" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition">
        Get In Touch
      </Link>
    </div>
  </div>
);

// --- PAGE 2: ABOUT ---
const About = () => (
  <div className="max-w-4xl mx-auto py-10 space-y-8">
    <div className="text-center">
      <h2 className="text-4xl font-bold text-gray-900">About Our Systems</h2>
      <p className="text-gray-600 mt-2">Transitioning engineering concepts into robust, componentized solutions.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center space-y-3">
        <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-full"><Layers /></div>
        <h3 className="font-bold text-lg">Modular Framework</h3>
        <p className="text-sm text-gray-600">Strict structural organization splitting contexts, custom rendering paths, and views.</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center space-y-3">
        <div className="mx-auto w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-full"><Briefcase /></div>
        <h3 className="font-bold text-lg">State Isolation</h3>
        <p className="text-sm text-gray-600">Context containers cleanly holding local structures away from display layer presentation logic.</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center space-y-3">
        <div className="mx-auto w-12 h-12 bg-purple-50 text-purple-600 flex items-center justify-center rounded-full"><Users /></div>
        <h3 className="font-bold text-lg">Adaptive UX</h3>
        <p className="text-sm text-gray-600">Fluid break-points making application structures easily readable cross-device seamlessly.</p>
      </div>
    </div>
  </div>
);

// --- PAGE 3: SERVICES (API INTEGRATION) ---
const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(res => res.json())
      .then(data => {
        const customTitles = ["Frontend Engineering", "Cloud Cloud Integration", "Database Architecture"];
        const transformed = data.map((item, idx) => ({
          id: item.id,
          title: customTitles[idx] || item.title,
          body: item.body
        }));
        setServices(transformed);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-10">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-2">Technical Capabilities</h2>
      <p className="text-gray-600 text-center mb-12">Asynchronously fetched parameters directly consumed out of external mock APIs.</p>
      {loading ? (
        <div className="text-center text-blue-600 font-semibold text-lg animate-pulse">Querying functional dataset endpoints...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-blue-600 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.body}</p>
              </div>
              <span className="text-xs text-gray-400 mt-4 block">Endpoint ID: #0{service.id}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- PAGE 4: PROJECTS (CRUD OPERATIONS) ---
const Projects = () => {
  const { projects, addProject, updateProject, deleteProject } = useContext(ProjectContext);
  const [form, setForm] = useState({ title: '', tech: '', desc: '' });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateProject(editingId, form);
      setEditingId(null);
    } else {
      addProject(form);
    }
    setForm({ title: '', tech: '', desc: '' });
  };

  const startEdit = (project) => {
    setEditingId(project.id);
    setForm({ title: project.title, tech: project.tech, desc: project.desc });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
          <Plus size={20} className="text-blue-600" /> 
          {editingId ? "Modify Existing Entity" : "Provision New Application Entry"}
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" placeholder="Application Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required className="p-2.5 border rounded-lg text-sm" />
          <input type="text" placeholder="Systems Infrastructure / Tech" value={form.tech} onChange={e => setForm({...form, tech: e.target.value})} required className="p-2.5 border rounded-lg text-sm" />
          <input type="text" placeholder="Performance Parameters" value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} required className="p-2.5 border rounded-lg text-sm" />
          <button type="submit" className="md:col-span-3 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition text-sm shadow-sm">
            {editingId ? "Commit Entry Transformations" : "Append New Cluster Object"}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between transition hover:shadow-md">
            <div>
              <span className="text-xs font-mono tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md font-semibold">{project.tech}</span>
              <h4 className="text-lg font-bold mt-3 mb-2 text-gray-900">{project.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{project.desc}</p>
            </div>
            <div className="flex gap-4 border-t pt-4 mt-6 border-gray-100">
              <button onClick={() => startEdit(project)} className="flex items-center gap-1 text-xs font-medium text-amber-600 hover:text-amber-700"><Edit3 size={14}/> Edit</button>
              <button onClick={() => deleteProject(project.id)} className="flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"><Trash2 size={14}/> Terminate</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(false);

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmission = (e) => {
    e.preventDefault();
    let runtimeErrors = {};
    if (!formData.name.trim()) runtimeErrors.name = "Entity processing name required.";
    if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) runtimeErrors.email = "Invalid format structure.";
    if (formData.message.length < 10) runtimeErrors.message = "Payload data must exceed 10 metrics characters.";

    if (Object.keys(runtimeErrors).length === 0) {
      setStatus(true);
      setFormData({ name: '', email: '', message: '' });
    } else {
      setErrors(runtimeErrors);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100 mt-6">
      <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 text-gray-900"><Mail className="text-blue-600" /> Dispatch Pipeline</h3>
      <p className="text-sm text-gray-500 mb-6">Controlled forms layer showing real-time event runtime evaluation.</p>
      {status && <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm font-medium">Data payload transmitted successfully.</div>}
      
      <form onSubmit={handleSubmission} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Identity Node</label>
          <input type="text" name="name" value={formData.name} onChange={handleInput} className="w-full p-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name}</span>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Communication Routing Email</label>
          <input type="text" name="email" value={formData.email} onChange={handleInput} className="w-full p-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email}</span>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Message Stream Payload</label>
          <textarea name="message" rows="4" value={formData.message} onChange={handleInput} className="w-full p-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message}</span>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition font-medium text-sm shadow-sm">Execute Transmission</button>
      </form>
    </div>
  );
};

export default function App() {
  return (
    <ProjectProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
          <Navbar />
          <main className="flex-grow container mx-auto px-6 py-12 mt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ProjectProvider>
  );
}

