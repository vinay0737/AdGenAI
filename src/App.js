import React, { useState } from 'react';
import { Menu, X, ChevronRight, Check, Zap, Shield, Download, Share2, Sparkles, Image, Type, Palette, Layout, FileText, Upload, Play } from 'lucide-react';

export default function AdPlatformWebsite() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedTech, setExpandedTech] = useState({});

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'workflow', label: 'Workflow' },
    { id: 'features', label: 'Features' },
    { id: 'tech', label: 'Technology' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'demo', label: 'Demo Flow' }
  ];

  const workflowSteps = [
    {
      number: '01',
      title: 'Onboard & Start',
      time: '30 seconds',
      icon: Upload,
      description: 'Quick login via Google/Email or guest mode. Select from pre-built templates like "Grocery Promo" or "Alcohol Safe".',
      features: ['Multiple auth options', 'Template gallery', 'Platform selection', 'AI color extraction from brand guides']
    },
    {
      number: '02',
      title: 'Build Visual Layout',
      time: '2-3 minutes',
      icon: Layout,
      description: 'Drag-and-drop editor with intelligent snapping, automatic background removal, and real-time manipulations.',
      features: ['Drag-and-drop canvas', 'Auto BG removal', 'Smart snapping', 'Color palette picker']
    },
    {
      number: '03',
      title: 'AI-Enhancement',
      time: '1-2 minutes',
      icon: Sparkles,
      description: 'Generative AI creates design variants based on your description. Auto-correct ensures compliance.',
      features: ['AI layout suggestions', 'Generate design variants', 'Batch platform variants', 'Smart preview comparison']
    },
    {
      number: '04',
      title: 'Validate Compliance',
      time: '30 seconds',
      icon: Shield,
      description: 'Automatic scanning of 7 compliance rules with color-coded feedback and one-click fixes.',
      features: ['7-rule validation', 'Auto-fix suggestions', 'Real-time feedback', 'Compliance reporting']
    },
    {
      number: '05',
      title: 'Export & Deploy',
      time: '30 seconds',
      icon: Download,
      description: 'Download variants as ZIP with compliance report or upload directly to Facebook/Instagram.',
      features: ['Multi-format export', 'Compliance PDF', 'Direct platform upload', 'Shareable collab links']
    }
  ];

  const complianceRules = [
    { name: 'Safe Zones', description: 'Elements within platform-safe areas', tech: 'Turf.js for spatial analysis' },
    { name: 'Text Legibility', description: 'Fonts >24px, contrast >4.5:1', tech: 'Tesseract.js OCR + color contrast' },
    { name: 'Packshot BG Uniformity', description: 'Clean alpha channels post-masking', tech: 'Sharp image statistics' },
    { name: 'Brand/Promo Compliance', description: 'No excess claims per regulations', tech: 'Hugging Face zero-shot classification' },
    { name: 'Legal Tag Accuracy', description: 'Required tags present and accurate', tech: 'Tesseract.js with fuzzy matching' },
    { name: 'Platform Specs', description: 'Text <20% area, correct ratios', tech: 'Pixel counting + ratio validation' },
    { name: 'Accessibility', description: 'Alt text, color-blind safe, ARIA', tech: 'axe-core + chroma.js simulation' }
  ];

  const techStack = [
    {
      category: 'Frontend',
      technologies: [
        { 
          name: 'React.js', 
          use: 'Core framework with hooks', 
          license: 'MIT (Open Source)',
          cost: 'Free',
          depth: 'React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage state effectively using hooks like useState and useEffect. Maintained by Meta, it powers millions of apps worldwide with a vast ecosystem of libraries.',
          alternatives: [
            { name: 'Vue.js', license: 'MIT (Open Source)', cost: 'Free', brief: 'Progressive framework with reactive data binding and component composition for scalable apps.' },
            { name: 'Svelte', license: 'MIT (Open Source)', cost: 'Free', brief: 'Compiler that writes vanilla JS at build time, minimizing runtime overhead for faster performance.' }
          ]
        },
        { 
          name: 'Konva.js', 
          use: 'Canvas rendering & manipulation', 
          license: 'MIT (Open Source)',
          cost: 'Free',
          depth: 'Konva.js is a 2D Canvas JavaScript framework that enables high-performance animations, transitions, node nesting, layering, filtering, caching, and event handling. Ideal for interactive graphics and drag-and-drop editors, it abstracts away low-level canvas complexities for smoother development.',
          alternatives: [
            { name: 'Fabric.js', license: 'MIT (Open Source)', cost: 'Free', brief: 'Powerful canvas library for object model and interactions, great for custom editors.' },
            { name: 'PixiJS', license: 'MIT (Open Source)', cost: 'Free', brief: 'Fast 2D rendering engine using WebGL for high-performance graphics and animations.' }
          ]
        },
        { 
          name: 'React DnD', 
          use: 'Drag-and-drop interactions', 
          license: 'MIT (Open Source)',
          cost: 'Free',
          depth: 'React DnD provides a flexible and powerful toolkit for implementing drag-and-drop functionality in React applications. It uses the HTML5 drag-and-drop API under the hood but adds abstractions for touch devices, multiple backends, and complex interactions like nested lists.',
          alternatives: [
            { name: 'React Beautiful DnD', license: 'MIT (Open Source)', cost: 'Free', brief: 'Accessible drag-and-drop for lists, with built-in keyboard and screen reader support.' },
            { name: 'Dnd Kit', license: 'MIT (Open Source)',cost: 'Free', brief: 'Modern, lightweight drag-and-drop toolkit with sensors and modifiers for advanced control.' }
          ]
        },
        { 
          name: 'Tailwind CSS', 
          use: 'Styling with utility classes', 
          license: 'MIT (Open Source)',
          cost: 'Free (Core Framework); Paid for Tailwind UI Components ($19+/mo)',
          depth: 'Tailwind CSS is a utility-first CSS framework that allows rapid UI development by composing styles directly in markup. It promotes consistent design systems, reduces CSS bloat, and supports custom configurations via PostCSS, making it perfect for responsive, modern web apps.',
          alternatives: [
            { name: 'Chakra UI', license: 'MIT (Open Source)', cost: 'Free', brief: 'Accessible component library with themeable, modular styles for React apps.' },
            { name: 'Bootstrap', license: 'MIT (Open Source)', cost: 'Free', brief: 'Popular CSS framework with pre-built components and responsive grid system.' }
          ]
        }
      ]
    },
    {
      category: 'AI/ML',
      technologies: [
        { 
          name: 'Stable Diffusion', 
          use: 'Design variant generation', 
          license: 'CreativeML OpenRAIL-M (Open Source)',
          cost: 'Free for non-commercial; $20/mo for commercial use',
          depth: 'Stable Diffusion is a latent text-to-image diffusion model capable of generating photorealistic images from textual descriptions. Developed by Stability AI, it excels in creative tasks like ad variant generation, with fine-tuning options for custom styles, though commercial deployment requires a license.',
          alternatives: [
            { name: 'DALL-E 3', license: 'Proprietary (OpenAI)', cost: 'Paid ($0.04/image via API)', brief: 'Advanced text-to-image model with superior prompt adherence and creative outputs.' },
            { name: 'Midjourney', license: 'Proprietary', cost: 'Paid ($10+/mo subscription)', brief: 'Discord-based AI art generator known for artistic styles and community features.' }
          ]
        },
        { 
          name: 'Segment Anything Model', 
          use: 'Background removal', 
          license: 'Apache 2.0 (Open Source)',
          cost: 'Free',
          depth: 'SAM, from Meta AI, is a foundational model for image segmentation that can identify and mask any object in an image with zero-shot learning. It uses prompts like points or boxes for precise selections, revolutionizing tasks like automatic background removal in design tools.',
          alternatives: [
            { name: 'Remove.bg API', license: 'Proprietary', cost: 'Free tier (50 images/mo); Paid $0.20/image', brief: 'AI-powered background remover with instant results and API integration.' },
            { name: 'Clipdrop', license: 'Proprietary (Stability AI)', cost: 'Free tier; Paid $9/mo', brief: 'All-in-one AI tool for cleanup, relight, and background removal.' }
          ]
        },
        { 
          name: 'Hugging Face Transformers', 
          use: 'Text analysis & compliance', 
          license: 'Apache 2.0 (Open Source)',
          cost: 'Free (Library); Paid tiers for HF Inference/Compute ($9+/mo)',
          depth: 'Transformers library provides state-of-the-art pre-trained models for NLP tasks like classification and generation. It supports over 200k models on the Hugging Face Hub, enabling easy integration for compliance checks such as claim detection in ad copy.',
          alternatives: [
            { name: 'OpenAI GPT Models', license: 'Proprietary', cost: 'Paid ($0.002/1k tokens)', brief: 'Versatile language models for classification, generation, and fine-tuning via API.' },
            { name: 'spaCy', license: 'MIT (Open Source)', cost: 'Free', brief: 'Industrial-strength NLP library for entity recognition and text processing.' }
          ]
        },
        { 
          name: 'Tesseract.js', 
          use: 'OCR for text validation', 
          license: 'Apache 2.0 (Open Source)',
          cost: 'Free',
          depth: 'Tesseract.js is a pure JavaScript port of the Tesseract OCR engine, supporting 100+ languages for extracting text from images. It runs in the browser or Node.js, making it ideal for client-side validation of legal tags and text legibility in ad designs.',
          alternatives: [
            { name: 'Google Cloud Vision API', license: 'Proprietary', cost: 'Paid ($1.50/1k units)', brief: 'Advanced OCR with handwriting support and language detection.' },
            { name: 'EasyOCR', license: 'Apache 2.0 (Open Source)', cost: 'Free', brief: 'Python-based multi-language OCR with GPU acceleration.' }
          ]
        }
      ]
    },
    {
      category: 'Backend',
      technologies: [
        { 
          name: 'Node.js/Express', 
          use: 'API server', 
          license: 'MIT (Open Source)',
          cost: 'Free',
          depth: 'Node.js is a runtime for server-side JavaScript, and Express is a minimal web framework for building APIs. Together, they enable fast, non-blocking I/O for handling requests, middleware for auth/routing, and scalability for AI job processing in microservices.',
          alternatives: [
            { name: 'Python/FastAPI', license: 'MIT (Open Source)', cost: 'Free', brief: 'High-performance async framework with auto-docs and type hints.' },
            { name: 'Go/Gin', license: 'Apache 2.0 (Open Source)', cost: 'Free', brief: 'Lightweight HTTP router for building fast web apps.' }
          ]
        },
        { 
          name: 'PostgreSQL + S3', 
          use: 'Data & asset storage', 
          license: 'PostgreSQL: PostgreSQL License (Open Source); S3: Proprietary (AWS)',
          cost: 'PostgreSQL: Free; S3: Pay-as-you-go ($0.023/GB/mo for Standard)',
          depth: 'PostgreSQL is a robust, open-source relational database with advanced features like JSON support and full-text search. Paired with AWS S3 for scalable object storage, it handles user data, designs, and assets securely with ACID compliance and global replication.',
          alternatives: [
            { name: 'MongoDB + Cloudinary', license: 'SSPL (Open Source); Cloudinary: Proprietary', cost: 'MongoDB: Free tier; Cloudinary: Free (25GB/mo)', brief: 'NoSQL for flexible schemas + media optimization and delivery.' },
            { name: 'Supabase', license: 'Apache 2.0 (Open Source)', cost: 'Free tier (500MB DB)', brief: 'Firebase alternative with PostgreSQL, auth, and realtime.' }
          ]
        },
        { 
          name: 'BullMQ', 
          use: 'Job queue for AI processing', 
          license: 'MIT (Open Source)',
          cost: 'Free (Core); Pro: $95/mo for advanced features',
          depth: 'BullMQ is a Redis-based queue for Node.js, supporting delayed jobs, retries, and priorities. It excels in distributed task processing for AI workloads like image generation, with rate limiting and monitoring to ensure reliable, fault-tolerant operations.',
          alternatives: [
            { name: 'Celery (Python)', license: 'BSD (Open Source)', cost: 'Free', brief: 'Distributed task queue with support for multiple brokers like Redis/RabbitMQ.' },
            { name: 'RQ', license: 'BSD (Open Source)', cost: 'Free', brief: 'Simple Python job queue backed by Redis for lightweight tasks.' }
          ]
        },
        { 
          name: 'Sharp', 
          use: 'Image optimization', 
          license: 'Apache 2.0 (Open Source)',
          cost: 'Free',
          depth: 'Sharp is a high-performance Node.js image processing library using libvips. It supports resizing, cropping, and format conversion with minimal memory use, optimizing ad assets for web delivery while preserving quality and reducing file sizes.',
          alternatives: [
            { name: 'ImageMagick', license: 'Apache 2.0 (Open Source)', cost: 'Free', brief: 'Command-line tool for batch image manipulation and effects.' },
            { name: 'Pillow (Python)', license: 'HPND (Open Source)', cost: 'Free', brief: 'Fork of PIL for opening, manipulating, and saving image files.' }
          ]
        }
      ]
    },
    {
      category: 'Integration',
      technologies: [
        { 
          name: 'Meta Marketing API', 
          use: 'Direct FB/IG uploads', 
          license: 'Proprietary (Meta)',
          cost: 'Free API access; Paid for ad spend',
          depth: 'Meta\'s Marketing API allows programmatic ad creation, targeting, and reporting across Facebook and Instagram. It integrates with tools for A/B testing and compliance, enabling seamless deployment of AI-generated creatives directly to campaigns.',
          alternatives: [
            { name: 'Google Ads API', license: 'Proprietary', cost: 'Free API; Paid for ads', brief: 'Programmatic management of Google Ads campaigns and reporting.' },
            { name: 'TikTok Marketing API', license: 'Proprietary', cost: 'Free API; Paid for ads', brief: 'API for ad creation, targeting, and analytics on TikTok.' }
          ]
        },
        { 
          name: 'Firebase Auth', 
          use: 'Authentication', 
          license: 'Proprietary (Google)',
          cost: 'Free (Spark: Unlimited except phone); Blaze: Pay-as-you-go for phone ($0.01/verification)',
          depth: 'Firebase Authentication provides secure sign-in with email, social providers, and phone. It includes multi-factor auth and anonymous sessions, scaling effortlessly for user onboarding in collaborative design platforms with minimal backend code.',
          alternatives: [
            { name: 'Auth0', license: 'Proprietary', cost: 'Free tier (7k users); Paid $23+/mo', brief: 'Identity platform with social logins, MFA, and anomaly detection.' },
            { name: 'Supabase Auth', license: 'Apache 2.0 (Open Source)', cost: 'Free', brief: 'Open-source auth with JWT and row-level security.' }
          ]
        },
        { 
          name: 'Socket.io', 
          use: 'Real-time collaboration', 
          license: 'MIT (Open Source)',
          cost: 'Free',
          depth: 'Socket.io enables bidirectional, event-based communication between browsers and servers. It supports rooms, namespaces, and fallbacks to polling, powering live co-editing and previews in multi-user ad design sessions with low latency.',
          alternatives: [
            { name: 'Pusher', license: 'Proprietary', cost: 'Free tier (200k msgs/day); Paid $49+/mo', brief: 'Real-time messaging with channels and presence detection.' },
            { name: 'Ably', license: 'Proprietary', cost: 'Free tier (3M msgs/mo); Paid $25+/mo', brief: 'Global realtime infrastructure with pub/sub and history.' }
          ]
        },
        { 
          name: 'JSZip', 
          use: 'Batch export bundling', 
          license: 'MIT/GPLv3 (Open Source)',
          cost: 'Free',
          depth: 'JSZip is a JavaScript library for creating, reading, and editing ZIP files in the browser. It compresses multiple ad variants and reports into downloadable bundles, supporting streams for large files and async operations for smooth UX.',
          alternatives: [
            { name: 'JSZip (enhanced with AdmZip)', license: 'MIT (Open Source)', cost: 'Free', brief: 'Node.js-focused ZIP handler for server-side bundling.' },
            { name: 'Archiver (Node)', license: 'MIT (Open Source)', cost: 'Free', brief: 'Streaming archiver for creating ZIP/TAR archives.' }
          ]
        }
      ]
    }
  ];

  const keyFeatures = [
    {
      icon: Image,
      title: 'Smart Asset Handling',
      description: 'AI-powered background removal, automatic centering, and intelligent cropping for perfect product shots.'
    },
    {
      icon: Sparkles,
      title: 'Generative AI Magic',
      description: 'Describe your vision and watch AI generate multiple design variants in seconds. Summer refresh becomes reality.'
    },
    {
      icon: Type,
      title: 'Auto-Fitting Typography',
      description: 'Dynamic text that automatically scales and reflows to fit your design while maintaining readability.'
    },
    {
      icon: Palette,
      title: 'Brand Color Extraction',
      description: 'Upload your brand guide PDF and AI extracts your color palette automatically for consistent branding.'
    },
    {
      icon: Shield,
      title: 'Compliance Shield',
      description: 'Real-time validation against 7 advertising rules with instant fixes. Never worry about platform rejections.'
    },
    {
      icon: Share2,
      title: 'Collaborative Workflow',
      description: 'Share secure links with your team, export to multiple platforms, and maintain version control effortlessly.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-lg z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Zap className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                AdGen AI
              </span>
            </div>
           
            <div className="hidden md:flex space-x-8">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-purple-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-purple-500/20">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 hover:bg-slate-700"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
      {activeSection === 'hero' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              AI-Powered Ad Creation
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Create compliant, platform-ready advertisements in under 5 minutes.
              From concept to deployment with AI assistance every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                onClick={() => setActiveSection('workflow')}
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold flex items-center space-x-2 transition-all transform hover:scale-105"
              >
                <span>See How It Works</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveSection('tech')}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold border border-purple-500/30 transition-all"
              >
                Explore Technology
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { value: '<5 min', label: 'Total Time' },
                { value: '7 Rules', label: 'Compliance Checks' },
                { value: '100%', label: 'Platform Ready' },
                { value: 'AI-First', label: 'Design Process' }
              ].map((stat, i) => (
                <div key={i} className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-purple-500/20">
                  <div className="text-3xl font-bold text-purple-400 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {activeSection === 'workflow' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              5-Step Workflow
            </h2>
            <p className="text-center text-gray-400 mb-16 text-lg">
              From login to deployment in under 5 minutes
            </p>
            <div className="space-y-8">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="bg-slate-800/50 backdrop-blur rounded-xl p-6 md:p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all transform hover:scale-[1.02]"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                          <Icon className="w-10 h-10 text-purple-400" />
                        </div>
                      </div>
                     
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-4xl font-bold text-purple-400/50">{step.number}</span>
                          <h3 className="text-2xl font-bold">{step.title}</h3>
                          <span className="ml-auto px-3 py-1 bg-purple-600/20 rounded-full text-sm text-purple-300">
                            {step.time}
                          </span>
                        </div>
                       
                        <p className="text-gray-300 mb-4">{step.description}</p>
                       
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {step.features.map((feature, i) => (
                            <div key={i} className="flex items-center space-x-2 text-sm text-gray-400">
                              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {activeSection === 'features' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Key Features
            </h2>
            <p className="text-center text-gray-400 mb-16 text-lg">
              Powered by cutting-edge AI and intuitive design
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {keyFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all transform hover:scale-105"
                  >
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4 border border-purple-500/30">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {activeSection === 'tech' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Technology Stack
            </h2>
            <p className="text-center text-gray-400 mb-16 text-lg">
              Built with modern, scalable, and open-source technologies
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {techStack.map((category, catIndex) => (
                <div
                  key={catIndex}
                  className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20"
                >
                  <h3 className="text-2xl font-bold mb-4 text-purple-400">
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.technologies.map((tech, i) => (
                      <div key={i} className="flex items-start space-x-3 p-3 bg-slate-900/50 rounded-lg hover:bg-slate-900/70 transition-all">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div className="flex-grow">
                          <div className="font-semibold text-white mb-1">{tech.name}</div>
                          <div className="text-sm text-gray-300 mb-2">{tech.use}</div>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-2 py-1 bg-green-600/20 text-xs text-green-300 rounded">License: {tech.license}</span>
                            <span className="px-2 py-1 bg-blue-600/20 text-xs text-blue-300 rounded">Cost: {tech.cost}</span>
                          </div>
                          <button
                            onClick={() => setExpandedTech(prev => ({ ...prev, [`${category.category}-${i}`]: !prev[`${category.category}-${i}`] }))}
                            className="text-xs text-purple-400 hover:text-purple-300 mb-2 flex items-center gap-1"
                          >
                            {expandedTech[`${category.category}-${i}`] ? '−' : '+'} More details
                          </button>
                          {expandedTech[`${category.category}-${i}`] && (
                            <div>
                              <p className="text-sm text-gray-400 italic mb-3">{tech.depth}</p>
                              {tech.alternatives && tech.alternatives.length > 0 && (
                                <div className="ml-4 pl-4 border-l border-purple-500/30">
                                  <div className="text-xs font-semibold text-purple-300 mb-2 uppercase">Alternatives</div>
                                  <ul className="space-y-1 text-sm text-gray-400">
                                    {tech.alternatives.map((alt, altIndex) => (
                                      <li key={altIndex} className="flex items-center gap-2">
                                        <Check className="w-3 h-3 text-green-500" />
                                        <span>{alt.name} ({alt.license}, {alt.cost}): {alt.brief}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {activeSection === 'compliance' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              7-Rule Compliance Shield
            </h2>
            <p className="text-center text-gray-400 mb-16 text-lg">
              Automated validation ensures 100% platform compliance
            </p>
            <div className="space-y-4">
              {complianceRules.map((rule, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20 hover:border-green-500/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center border border-green-500/30">
                      <Shield className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">
                          Rule {index + 1}: {rule.name}
                        </h3>
                        <span className="px-3 py-1 bg-green-600/20 rounded-full text-xs text-green-300">
                          Automated
                        </span>
                      </div>
                      <p className="text-gray-300 mb-2">{rule.description}</p>
                      <p className="text-sm text-gray-500">
                        <span className="text-purple-400">Technology:</span> {rule.tech}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur rounded-xl p-8 border border-purple-500/30">
              <h3 className="text-2xl font-bold mb-4 text-center">Compliance Flow</h3>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <FileText className="w-6 h-6" />
                  </div>
                  <p className="font-semibold">Export Canvas</p>
                  <p className="text-sm text-gray-400">Image + JSON</p>
                </div>
                <ChevronRight className="w-6 h-6 text-purple-400 transform md:rotate-0 rotate-90" />
                <div className="flex-1">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6" />
                  </div>
                  <p className="font-semibold">Run 7 Rules</p>
                  <p className="text-sm text-gray-400">Parallel scan</p>
                </div>
                <ChevronRight className="w-6 h-6 text-purple-400 transform md:rotate-0 rotate-90" />
                <div className="flex-1">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Check className="w-6 h-6" />
                  </div>
                  <p className="font-semibold">Get Results</p>
                  <p className="text-sm text-gray-400">Auto-fix ready</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {activeSection === 'demo' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Interactive Demo Flow
            </h2>
            <p className="text-center text-gray-400 mb-16 text-lg">
              Experience the complete user journey
            </p>
            <div className="space-y-12">
              <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur rounded-2xl p-8 border border-purple-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center">
                    <Upload className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Step 1: Quick Start</h3>
                    <p className="text-gray-400">Choose template and upload assets</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-slate-900/50 p-4 rounded-lg border border-purple-500/20">
                    <div className="text-purple-400 font-semibold mb-2">Login Options</div>
                    <div className="text-sm text-gray-400 space-y-1">
                      <div>• Google OAuth</div>
                      <div>• Email/Password</div>
                      <div>• Guest Mode (24h)</div>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-lg border border-purple-500/20">
                    <div className="text-purple-400 font-semibold mb-2">Template Gallery</div>
                    <div className="text-sm text-gray-400 space-y-1">
                      <div>• Grocery Promo</div>
                      <div>• Alcohol Safe</div>
                      <div>• 50+ Templates</div>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-lg border border-purple-500/20">
                    <div className="text-purple-400 font-semibold mb-2">Brand Input</div>
                    <div className="text-sm text-gray-400 space-y-1">
                      <div>• Upload brand guide</div>
                      <div>• AI extracts colors</div>
                      <div>• Auto-populate fonts</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-pink-900/30 backdrop-blur rounded-2xl p-8 border border-pink-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-pink-600 rounded-xl flex items-center justify-center">
                    <Layout className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Step 2: Visual Editor</h3>
                    <p className="text-gray-400">Drag, drop, and manipulate</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Drag packshot with auto BG removal</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Smart snap to grid center</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Resize/rotate with constraints</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>AI color palette suggestions</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Auto-fit typography</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Real-time preview</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-blue-900/30 backdrop-blur rounded-2xl p-8 border border-blue-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Step 3: AI Enhancement</h3>
                    <p className="text-gray-400">Generate variants and optimize</p>
                  </div>
                </div>
                <div className="bg-slate-900/50 p-6 rounded-lg border border-blue-500/20">
                  <div className="text-center mb-4">
                    <div className="inline-block px-4 py-2 bg-blue-600/20 rounded-full text-blue-300 mb-4">
                      Example Prompt
                    </div>
                    <div className="text-xl text-gray-300 italic mb-6">
                      Create a summer refresh vibe with vibrant colors
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {['Variant A', 'Variant B', 'Variant C'].map((v, i) => (
                      <div key={i} className="aspect-square bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                        <div className="text-center">
                          <Play className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                          <div className="text-sm">{v}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-green-900/30 backdrop-blur rounded-2xl p-8 border border-green-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Step 4: Auto-Validation</h3>
                    <p className="text-gray-400">Compliance check in seconds</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-7 gap-2">
                  {complianceRules.map((rule, i) => (
                    <div key={i} className="bg-green-600/10 p-3 rounded-lg border border-green-500/30 text-center">
                      <Check className="w-6 h-6 mx-auto mb-2 text-green-400" />
                      <div className="text-xs text-gray-400">{rule.name}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-green-600/10 rounded-lg border border-green-500/30 text-center">
                  <div className="text-green-400 font-bold text-lg">All Checks Passed</div>
                  <div className="text-sm text-gray-400 mt-1">Ready for export</div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/50 to-orange-900/30 backdrop-blur rounded-2xl p-8 border border-orange-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center">
                    <Download className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Step 5: Export & Deploy</h3>
                    <p className="text-gray-400">Download or upload directly</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>ZIP bundle with all variants</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Compliance report PDF</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Multi-format (PNG, JPG, GIF)</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Direct upload to Meta</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Shareable collaboration links</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span>Version history tracking</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <button className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-all">
                    Start Your Free Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <footer className="py-12 px-4 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 AdGen AI. Built with ❤️ and lots of AI magic.</p>
        </div>
      </footer>
    </div>
  );
}