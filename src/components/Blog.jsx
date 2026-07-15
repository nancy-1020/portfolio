import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ArrowRight, CornerDownRight } from 'lucide-react';

const POSTS = [
  {
    id: 'spring-security-jwt',
    title: 'Building Secure REST APIs with Spring Security & JWT',
    excerpt: 'A deep dive into security architecture, role-based controls, filters, and JSON Web Token (JWT) validation workflows in Spring Boot.',
    date: 'July 10, 2026',
    readTime: '6 min read',
    content: `# Building Secure REST APIs with Spring Security & JWT

Securing microservices and enterprise backends requires robust authentication layers. In this article, we outline the exact architecture used to secure production Java Spring Boot REST endpoints.

## The Security Filter Chain

Spring Security operates on a chain of servlet filters. When an HTTP request reaches the server, it travels through these filters before invoking the Controller:

1. **UsernamePasswordAuthenticationFilter**: Extracts credentials for initial login.
2. **JwtRequestFilter** (Custom): Intercepts subsequent REST calls to extract the bearer token from the \`Authorization\` headers.
3. **ExceptionTranslationFilter**: Handles authentication exception routing.

### Custom JWT Interceptor implementation

Here is the filter structure we write to capture incoming headers:

\`\`\`java
public class JwtRequestFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain chain) {
        // 1. Extract Bearer token
        // 2. Validate token signature and expiration
        // 3. Inject user roles to SecurityContext
    }
}
\`\`\`

## Key Security Best Practices

* **Always use HTTPS**: Never transmit authorization headers over plain text channels.
* **Short Expiration Times**: Set JWT lifetime to 15-30 minutes, combined with secure refresh token cycles.
* **Validate Cryptographic Signatures**: Sign tokens with HS256/RS256 algorithms using environment-secured keys.
`
  },
  {
    id: 'django-postgres-scaling',
    title: 'Scaling Django Applications: SQLite to PostgreSQL Migration',
    excerpt: 'Lessons learned migrating local relational DB backends to robust postgres engines on AWS RDS, optimizing pools, and configuring django routers.',
    date: 'June 22, 2026',
    readTime: '4 min read',
    content: `# Scaling Django Applications: SQLite to PostgreSQL Migration

Django comes pre-configured with SQLite. While excellent for prototyping, SQLite blocks transactions under concurrent write loads, making it unsuitable for live production.

## Why SQLite Fails at Scale

SQLite operates via file locks. When a client writes to the database, the entire database file is locked. Under load, this triggers:

* **DatabaseLocked exceptions**: Subsequent write transactions fail.
* **Increased latency**: Read threads queue up waiting for write transactions to clear.

## Transitioning to PostgreSQL

PostgreSQL utilizes Multi-Version Concurrency Control (MVCC) allowing concurrent reads and writes without blocking.

### Django DATABASES Configuration

Update your \`settings.py\` to target PostgreSQL instances securely via environment variables:

\`\`\`python
DATABASES = {
    'default': dj_database_url.config(
        default='postgres://user:pass@host:port/dbname',
        conn_max_age=600
    )
}
\`\`\`

*Using \`conn_max_age=600\` persistent database connections reduces TCP handshake overhead, improving performance by up to 20%.*
`
  },
  {
    id: 'dsa-competitive-programming',
    title: 'Solving DSA Challenges: Patterns & Trade-offs',
    excerpt: 'Reflections after solving 250+ LeetCode problems: breaking down optimal sliding windows, hash maps lookup optimizations, and graph traversal schemas.',
    date: 'May 14, 2026',
    readTime: '5 min read',
    content: `# Solving DSA Challenges: Patterns & Trade-offs

Solving 250+ algorithmic challenges reveals that most questions resolve to a handful of fundamental patterns. Mastering these patterns is more effective than memorizing solutions.

## The Optimal Lookup Pattern: Hash Maps

When performing searches or mapping indices, nested loops result in \`O(N²)\` time complexity. Introducing a Hash Map trades memory for speed, reducing lookup time to \`O(N)\` average.

### Example: Two Sum Optimization

Instead of scanning all pairs, store indices in a map during a single pass:

\`\`\`python
def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
\`\`\`

## Key Takeaways

1. **Space-Time Trade-offs**: Using extra pointers or structures can frequently eliminate nested operations.
2. **Edge Cases**: Always write test cases for empty arrays, single elements, negative inputs, and arithmetic overflow bounds.
`
  }
];

// Extremely simple Markdown to HTML component parser
function MarkdownRenderer({ content }) {
  const lines = content.split('\n');
  const renderedElements = [];
  let inCodeBlock = false;
  let codeContent = [];

  lines.forEach((line, idx) => {
    // Code block handling
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        renderedElements.push(
          <pre key={`code-${idx}`} className="p-4 rounded-xl bg-slate-950 border border-border text-[11px] font-mono text-emerald-400 overflow-x-auto my-4 leading-normal select-all">
            <code>{codeContent.join('\n')}</code>
          </pre>
        );
        codeContent = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeContent.push(line);
      return;
    }

    // Title / Headers
    if (line.startsWith('# ')) {
      renderedElements.push(
        <h1 key={idx} className="text-3xl font-display font-extrabold text-text mt-8 mb-4 border-b border-border/40 pb-2">
          {line.substring(2)}
        </h1>
      );
    } else if (line.startsWith('## ')) {
      renderedElements.push(
        <h2 key={idx} className="text-xl font-display font-bold text-accent mt-6 mb-3">
          {line.substring(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      renderedElements.push(
        <h3 key={idx} className="text-lg font-display font-bold text-text mt-4 mb-2">
          {line.substring(4)}
        </h3>
      );
    }
    // Lists
    else if (line.startsWith('* ')) {
      renderedElements.push(
        <div key={idx} className="flex items-start text-sm text-text-secondary leading-relaxed pl-4 my-1.5 font-sans">
          <CornerDownRight className="w-3.5 h-3.5 mr-2 mt-1 text-accent shrink-0" />
          <span>{line.substring(2)}</span>
        </div>
      );
    } else if (line.startsWith('1. ')) {
      renderedElements.push(
        <div key={idx} className="flex items-start text-sm text-text-secondary leading-relaxed pl-4 my-1.5 font-sans">
          <span className="font-mono text-xs font-bold text-accent mr-2 mt-0.5 shrink-0">{line.substring(0, 3)}</span>
          <span>{line.substring(3)}</span>
        </div>
      );
    }
    // Paragraph / Normal lines
    else if (line.trim()) {
      renderedElements.push(
        <p key={idx} className="text-sm text-text-secondary leading-relaxed my-3 font-sans">
          {line}
        </p>
      );
    }
  });

  return <div className="space-y-2">{renderedElements}</div>;
}

export default function Blog() {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="py-24 relative overflow-hidden bg-primary/20 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {!activePost && (
          <div className="mb-16">
            <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
              <BookOpen className="w-4 h-4" />
              <span>05 / TECHNICAL_JOURNAL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Engineering Journal
            </h2>
            <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
          </div>
        )}

        {/* Article details view */}
        {activePost ? (
          <div className="animate-fade-in space-y-6">
            <button 
              onClick={() => setActivePost(null)}
              className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-accent hover:underline mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to articles list</span>
            </button>

            <div className="border-t border-border pt-6">
              <MarkdownRenderer content={activePost.content} />
            </div>

            <div className="h-px bg-border/40 mt-12 mb-6"></div>
            
            <button 
              onClick={() => setActivePost(null)}
              className="px-5 py-2.5 rounded-lg bg-primary-card border border-border text-xs font-sans font-semibold text-text-secondary hover:text-text hover:border-text transition-all"
            >
              Back to Journal
            </button>
          </div>
        ) : (
          /* Cards list */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POSTS.map((post) => (
              <div 
                key={post.id}
                onClick={() => setActivePost(post)}
                className="glass-panel p-6 rounded-xl flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <h3 className="text-lg font-display font-bold text-text group-hover:text-accent transition-colors duration-200 mb-3 leading-snug mt-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-text-secondary font-sans leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center text-xs font-mono font-bold text-accent group-hover:translate-x-1.5 transition-transform duration-200">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
