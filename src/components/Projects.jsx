import React, { useState } from 'react';
import { Sparkles, ExternalLink, ChevronRight, X, ShieldAlert, Cpu, Award } from 'lucide-react';
import { Github } from './Icons';

const PROJECTS = [
  {
    id: 'food-delivery',
    title: 'Food Delivery Platform Backend',
    category: 'java',
    tech: ['Spring Boot', 'Spring Security', 'Hibernate', 'JPA', 'React', 'MySQL', 'AWS EC2', 'AWS S3', 'Railway', 'Razorpay'],
    desc: 'An enterprise-grade backend system for a food ordering platform featuring JWT security, payment gateway flows, and cloud deployment.',
    problem: 'Creating a highly transactional and secure marketplace that handles multiple cart states, order processing pipelines, and payment events concurrently without race conditions.',
    solution: 'Designed and implemented 15+ micro-services-style REST endpoints using Java/Spring Boot. Enforced strict state machines for order lifecycle processing and created relational database schemas optimized with index keys.',
    metrics: 'Integrated Razorpay payment systems, deployed on AWS EC2, and implemented secure role-based JWT auth.',
    challenges: 'Handling Razorpay payment webhooks and ensuring transaction idempotency (so multiple API calls for the same event do not double-charge or create duplicate orders). Resolved by implementing a central transaction lock table in MySQL.',
    role: 'Lead Backend Developer & DevOps Engineer',
    code: `// JWT Authentication Filter Example
@Component
public class JwtRequestFilter extends OncePerRequestFilter {
    @Autowired
    private MyUserDetailsService userDetailsService;
    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain chain) throws ServletException, IOException {
        final String authHeader = request.getHeader("Authorization");
        String username = null;
        String jwt = null;

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            jwt = authHeader.substring(7);
            username = jwtUtil.extractUsername(jwt);
        }
        // Validate user details and inject security context
        chain.doFilter(request, response);
    }
}`,
    diagramType: 'food'
  },
  {
    id: 'ai-email',
    title: 'AI Email Writing Assistant',
    category: 'java',
    tech: ['Java', 'Spring Boot', 'REST API', 'JavaScript', 'Chrome Extension', 'Gemini API'],
    desc: 'An AI-powered writing assistant integrated into Gmail via a Chrome extension, utilizing Spring Boot and Gemini APIs to automate context-aware email replies.',
    problem: 'Drafting repetitive or contextually nuanced email responses is time-consuming. Users need a seamless, inline AI helper directly inside their email client to write personalized drafts with a single click.',
    solution: 'Engineered a lightweight Chrome Extension that hooks into the Gmail compose DOM, coupled with a Spring Boot REST backend that forwards requests to the Gemini API using custom system instructions to tailor reply tones.',
    metrics: 'Drastically reduces email response latency, handles multiple response tones dynamically, and leverages Gemini API tokens with custom response validators.',
    challenges: 'Injecting content into Gmail\'s dynamic compose window without breaking existing DOM structures or interfering with draft saving actions. Resolved by using MutationObserver and secure content-script routing.',
    role: 'Lead Full-Stack Developer & Extension Architect',
    code: `// Spring Boot Email API Controller
@RestController
@RequestMapping("/api/email")
@CrossOrigin("*")
public class EmailGeneratorController {
    
    @Autowired
    private EmailGeneratorService emailGeneratorService;
    
    @PostMapping("/generate")
    public ResponseEntity<String> generateReply(@RequestBody EmailRequest request) {
        String reply = emailGeneratorService.generateEmailReply(request);
        return ResponseEntity.ok(reply);
    }
}`,
    diagramType: 'email'
  },
  {
    id: 'chat-system',
    title: 'Real-Time Chat & Room Engine',
    category: 'python',
    tech: ['Django', 'Django REST Framework', 'Python', 'SQLite', 'CORS Headers'],
    desc: 'A robust API backend and real-time environment for chat-room coordination, profiles management, and media distribution.',
    problem: 'Supporting lightweight concurrent chat room actions, secure authentication, and profile media sharing with minimal configuration overhead.',
    solution: 'Built structured RESTful APIs using Django REST Framework for messaging services, room routing, and avatar image uploading. Structured in strict compliance with PEP 8 backend patterns.',
    metrics: 'Optimized media uploads, handled CORS headers for frontend consumption, and designed room data storage.',
    challenges: 'Handling static content and cross-origin requests securely while enabling fast local environment loading. Resolved by creating dynamic CORS whitelist middleware and optimized sqlite page structures.',
    role: 'SDE Intern / Python Developer',
    code: `# Django REST Framework Serializer Example
from rest_framework import serializers
from .models import Message, ChatRoom

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')

    class Meta:
        model = Message
        fields = ['id', 'room', 'sender', 'sender_name', 'content', 'timestamp', 'media']
        read_only_fields = ['id', 'timestamp']

    def validate_content(self, value):
        if not value and not self.initial_data.get('media'):
            raise serializers.ValidationError("Message must contain text content or media attachments.")
        return value
`,
    diagramType: 'chat'
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeModal, setActiveModal] = useState(null);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-primary/40 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              <span>03 / CASE_STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Featured Engineering Projects
            </h2>
            <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
          </div>

          {/* Filtering tabs */}
          <div className="flex items-center space-x-2 bg-primary-card/50 p-1.5 rounded-xl border border-border">
            {['all', 'java', 'python'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                  filter === tab 
                    ? 'bg-accent text-white shadow-glow' 
                    : 'text-text-secondary hover:text-text'
                }`}
              >
                {tab === 'all' ? 'All Stacks' : tab === 'java' ? 'Java / Boot' : 'Python / Django'}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="glass-panel p-8 rounded-2xl flex flex-col justify-between group cursor-pointer"
              onClick={() => setActiveModal(project)}
            >
              <div>
                <span className="text-[10px] font-mono text-accent uppercase tracking-wider font-semibold border border-accent/20 px-2 py-0.5 rounded bg-accent/5">
                  {project.category === 'java' ? 'Java Environment' : 'Python Environment'}
                </span>
                
                <h3 className="text-2xl font-display font-bold mt-4 mb-3 text-text group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                
                <p className="text-sm text-text-secondary font-sans leading-relaxed mb-6">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.tech.map((t) => (
                    <span 
                      key={t}
                      className="text-[10px] font-mono text-text-muted bg-primary-card px-2 py-1 rounded border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center text-xs font-mono font-bold text-accent group-hover:translate-x-1.5 transition-transform duration-200">
                <span>Explore Technical Case Study</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Overlay */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-4xl glass-panel bg-primary rounded-2xl overflow-hidden shadow-2xl animate-fade-in my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-start p-6 border-b border-border bg-primary-card/50">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-text mb-1">
                  {activeModal.title}
                </h3>
                <span className="text-xs font-mono text-accent font-semibold">{activeModal.role}</span>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg hover:bg-primary-card text-text-secondary hover:text-text transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-8">
              
              {/* Context Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-semibold">The Problem</h4>
                    <p className="text-sm text-text-secondary leading-relaxed font-sans">{activeModal.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-semibold">The Solution</h4>
                    <p className="text-sm text-text-secondary leading-relaxed font-sans">{activeModal.solution}</p>
                  </div>
                </div>

                <div className="space-y-4 bg-primary-card/30 p-5 rounded-xl border border-border">
                  <div className="flex items-center space-x-2 text-accent">
                    <Award className="w-4 h-4" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">Metrics / Outcomes</span>
                  </div>
                  <p className="text-xs text-text-secondary font-sans leading-relaxed">{activeModal.metrics}</p>
                  
                  <div className="h-px bg-border/50"></div>
                  
                  <div>
                    <span className="text-[10px] font-mono text-text-muted uppercase block mb-1">Tech Details</span>
                    <div className="flex flex-wrap gap-1">
                      {activeModal.tech.map((t) => (
                        <span key={t} className="text-[9px] font-mono text-text bg-primary border border-border px-1.5 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Animated SVG Architecture Diagram */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-semibold">Architecture Diagram</h4>
                <div className="w-full bg-slate-950/80 rounded-xl border border-border p-4 flex items-center justify-center">
                  {activeModal.diagramType === 'food' ? (
                    <svg viewBox="0 0 700 240" className="w-full max-w-[650px] font-mono text-[9px] fill-text">
                      {/* Grid connections lines */}
                      <path d="M 110 120 L 230 120" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
                      <path d="M 330 120 L 450 120" stroke="var(--color-accent)" strokeWidth="1.5" />
                      <path d="M 550 120 L 610 120" stroke="var(--color-accent-secondary)" strokeWidth="1" />
                      <path d="M 490 145 L 490 200 L 410 200" stroke="var(--color-accent)" strokeWidth="1" />
                      <path d="M 270 145 L 270 200 L 190 200" stroke="var(--color-accent-secondary)" strokeWidth="1" />
                      
                      {/* React Client */}
                      <rect x="10" y="85" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="60" y="115" textAnchor="middle" fontWeight="bold">React Client</text>
                      <text x="60" y="130" textAnchor="middle" fill="var(--color-text-secondary)">Web Frontend</text>

                      {/* Spring Security Auth Gateway */}
                      <rect x="230" y="85" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="280" y="115" textAnchor="middle" fontWeight="bold">Spring Security</text>
                      <text x="280" y="130" textAnchor="middle" fill="var(--color-text-secondary)">JWT Filter Gateway</text>

                      {/* Spring Boot Core Engine */}
                      <rect x="450" y="85" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-accent)" strokeWidth="1.5" />
                      <text x="500" y="115" textAnchor="middle" fontWeight="bold" fill="var(--color-accent)">Spring Boot</text>
                      <text x="500" y="130" textAnchor="middle" fill="var(--color-text-secondary)">Core Application</text>

                      {/* MySQL Database */}
                      <rect x="310" y="175" width="100" height="50" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="360" y="205" textAnchor="middle" fontWeight="bold">MySQL DB</text>

                      {/* AWS S3 */}
                      <rect x="90" y="175" width="100" height="50" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="140" y="205" textAnchor="middle" fontWeight="bold">AWS S3</text>
                      <text x="140" y="215" textAnchor="middle" fill="var(--color-text-secondary)">Media attachments</text>

                      {/* Razorpay Gateway */}
                      <circle cx="640" cy="120" r="30" fill="var(--color-bg-secondary)" stroke="var(--color-accent-secondary)" strokeWidth="1.5" />
                      <text x="640" y="123" textAnchor="middle" fontWeight="bold">Razorpay</text>
                    </svg>
                  ) : activeModal.diagramType === 'email' ? (
                    <svg viewBox="0 0 600 200" className="w-full max-w-[550px] font-mono text-[9px] fill-text">
                      {/* Chrome Extension -> Spring Boot -> Gemini API */}
                      <path d="M 120 100 L 230 100" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
                      <path d="M 330 100 L 440 100" stroke="var(--color-accent)" strokeWidth="1.5" />
                      
                      {/* Chrome Extension */}
                      <rect x="20" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="70" y="95" textAnchor="middle" fontWeight="bold">Chrome Ext</text>
                      <text x="70" y="110" textAnchor="middle" fill="var(--color-text-secondary)">Gmail Injector</text>

                      {/* Spring Boot REST API */}
                      <rect x="230" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-accent)" strokeWidth="1.5" />
                      <text x="280" y="95" textAnchor="middle" fontWeight="bold" fill="var(--color-accent)">Spring Boot</text>
                      <text x="280" y="110" textAnchor="middle" fill="var(--color-text-secondary)">REST Services</text>

                      {/* Gemini API */}
                      <rect x="440" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="490" y="95" textAnchor="middle" fontWeight="bold">Gemini API</text>
                      <text x="490" y="110" textAnchor="middle" fill="var(--color-text-secondary)">LLM Generator</text>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 600 200" className="w-full max-w-[550px] font-mono text-[9px] fill-text">
                      <path d="M 120 100 L 230 100" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
                      <path d="M 330 100 L 440 100" stroke="var(--color-accent)" strokeWidth="1.5" />
                      <path d="M 280 125 L 280 170 L 220 170" stroke="var(--color-accent-secondary)" strokeWidth="1" />
                      
                      {/* Web Client */}
                      <rect x="20" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="70" y="95" textAnchor="middle" fontWeight="bold">Web client</text>
                      <text x="70" y="110" textAnchor="middle" fill="var(--color-text-secondary)">HTML/CSS/JS</text>

                      {/* Django REST Gateway */}
                      <rect x="230" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="280" y="95" textAnchor="middle" fontWeight="bold">Django REST</text>
                      <text x="280" y="110" textAnchor="middle" fill="var(--color-text-secondary)">API Endpoints</text>

                      {/* SQLite Database */}
                      <rect x="440" y="65" width="100" height="70" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-accent)" strokeWidth="1.5" />
                      <text x="490" y="95" textAnchor="middle" fontWeight="bold" fill="var(--color-accent)">SQLite DB</text>
                      <text x="490" y="110" textAnchor="middle" fill="var(--color-text-secondary)">Relational Store</text>

                      {/* CORS Headers config */}
                      <rect x="120" y="150" width="100" height="40" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.5" />
                      <text x="170" y="175" textAnchor="middle" fontWeight="bold">CORS Config</text>
                    </svg>
                  )}
                </div>
              </div>

              {/* Challenge Highlight */}
              <div className="bg-red-500/5 border border-red-500/20 p-5 rounded-xl flex items-start space-x-3.5">
                <ShieldAlert className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider mb-1">Challenge Highlight</h5>
                  <p className="text-xs text-text-secondary font-sans leading-relaxed">{activeModal.challenges}</p>
                </div>
              </div>

              {/* Code Snippets Section */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-accent">
                  <Cpu className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">Source Code Highlights</span>
                </div>
                <pre className="p-4 rounded-xl bg-slate-950 border border-border text-[10px] font-mono text-emerald-400 overflow-x-auto leading-normal">
                  <code>{activeModal.code}</code>
                </pre>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex justify-between items-center p-6 border-t border-border bg-primary-card/50 text-xs">
              <span className="text-text-muted font-mono">Status: Production Verified</span>
              <div className="flex space-x-3">
                <a 
                  href="https://github.com/nancy-1020" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-primary-card border border-border text-text-secondary hover:text-text transition-all font-sans font-medium"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </a>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-lg bg-accent text-white font-sans font-bold shadow-glow hover:opacity-90 transition-all"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
