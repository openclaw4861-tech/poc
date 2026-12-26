"use client";

import Link from 'next/link';
import { useState } from 'react';

interface Brief {
  title: string;
  date: string;
  type: 'weekly' | 'book' | 'tech' | 'futurist' | 'software';
  description: string;
  file: string;
  badge?: string;
}

const briefs: Brief[] = [
  {
    title: "Weekly Tech Briefing — December 26, 2026",
    date: "December 26, 2026",
    type: "tech",
    description: "Briefing covers collapsed engineering pipelines, AI attractor states, and GUI-colonizing agents requiring deterministic non-LLM guardrails",
    file: "/briefs/weekly-briefing-2026-12-26.html",
    badge: "Latest"
  },
  {
    title: "Construction Software Brief — December 23, 2026",
    date: "December 23, 2026",
    type: "software",
    description: "Browser-native IFC and Blender-based curtain-wall QTO make open-source AEC stacks production-viable for glazing",
    file: "/briefs/software-brief-2026-12-23.html",
    badge: "Latest"
  },
  {
    title: "Futurist Technology Brief — December 22, 2026",
    date: "December 22, 2026",
    type: "futurist",
    description: "Physical AI shifts from greenfield robotics to brownfield retrofit autonomy via open CAN and CNC overlays without new capital",
    file: "/briefs/futurist-brief-2026-12-22.html",
    badge: "Latest"
  },
  {
    title: "Weekly Tech Briefing — December 19, 2026",
    date: "December 19, 2026",
    type: "tech",
    description: "Agent interoperability standard and $800 offline AI emerged as visual capture replaced software integration creating liability gaps in fabrication",
    file: "/briefs/weekly-briefing-2026-12-19.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — December 16, 2026",
    date: "December 16, 2026",
    type: "software",
    description: "Open-source AEC tools enable browser-native IFC review, curtain-wall takeoffs and reality-capture analysis for glazing without legacy per-seat licenses",
    file: "/briefs/software-brief-2026-12-16.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — December 15, 2026",
    date: "December 15, 2026",
    type: "futurist",
    description: "Fabrication intelligence decouples from OEM hardware via retrofit control overlays insurer auditability and rentable generative materials pipelines",
    file: "/briefs/futurist-brief-2026-12-15.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — December 12, 2026",
    date: "December 12, 2026",
    type: "tech",
    description: "AI commoditization shifts advantage to infrastructure and verification rigor while agent-native endpoints replace traditional software interfaces",
    file: "/briefs/weekly-briefing-2026-12-12.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — December 09, 2026",
    date: "December 09, 2026",
    type: "software",
    description: "ThatOpen web-ifc displaces Autodesk Forge as IfcOpenShell Bonsai and OpenProject mature in open-source glazing and facade workflows",
    file: "/briefs/software-brief-2026-12-09.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — December 08, 2026",
    date: "December 08, 2026",
    type: "futurist",
    description: "Industrial value shifts to narrow auditable physical AI retrofitted onto legacy equipment",
    file: "/briefs/futurist-brief-2026-12-08.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — December 05, 2026",
    date: "December 05, 2026",
    type: "tech",
    description: "AI agents replace human GUIs, sub-$1k edge hardware runs models offline, and adversarial threats shift to data poisoning and unverifiable answers",
    file: "/briefs/weekly-briefing-2026-12-05.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — December 02, 2026",
    date: "December 02, 2026",
    type: "software",
    description: "Browser-native open-source AEC tools like ThatOpen's web-ifc are replacing traditional per-seat licensing models",
    file: "/briefs/software-brief-2026-12-02.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — December 01, 2026",
    date: "December 01, 2026",
    type: "futurist",
    description: "Signals indicate a shift from generalist AI to narrow verifiable systems in auditable domains and capital flows to physical intelligence retrofit",
    file: "/briefs/futurist-brief-2026-12-01.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — November 28, 2026",
    date: "November 28, 2026",
    type: "tech",
    description: "Portable AI enables cloud-free field agents on tablets but GPS spoofing and adversarial outputs make location and vendor files liabilities",
    file: "/briefs/weekly-briefing-2026-11-28.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — November 25, 2026",
    date: "November 25, 2026",
    type: "software",
    description: "Open-source AEC tools ThatOpen Engine and web-ifc now displace Autodesk Forge for browser-native IFC interrogation with 489k weekly downloads",
    file: "/briefs/software-brief-2026-11-25.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — November 24, 2026",
    date: "November 24, 2026",
    type: "futurist",
    description: "Signals highlight a shift to narrow adversarial B2B agentic workflows and retrofitted physical intelligence",
    file: "/briefs/futurist-brief-2026-11-24.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — November 21, 2026",
    date: "November 21, 2026",
    type: "tech",
    description: "MCP fragments the AI stack into portable agents while trust engineering and edge inference advance amid adversarial threats driving sandboxed ingestion",
    file: "/briefs/weekly-briefing-2026-11-21.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — November 18, 2026",
    date: "November 18, 2026",
    type: "software",
    description: "Open-source AEC tools web-ifc and ThatOpen v3.6.x enter production for glazing as browser-native alternatives to Autodesk tools",
    file: "/briefs/software-brief-2026-11-18.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — November 17, 2026",
    date: "November 17, 2026",
    type: "futurist",
    description: "Narrow schema-driven autonomous agents and machine-readable interfaces will reshape commerce across glazing and construction",
    file: "/briefs/futurist-brief-2026-11-17.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — November 14, 2026",
    date: "November 14, 2026",
    type: "tech",
    description: "Briefing covers verified trust for deployable physical AI and agent stacks plus hybrid classical-neural reasoning as a hedge against GPU scarcity",
    file: "/briefs/weekly-briefing-2026-11-14.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — November 11, 2026",
    date: "November 11, 2026",
    type: "software",
    description: "Open-source browser-native IFC tools eliminate per-seat licensing and match commercial glazing capability",
    file: "/briefs/software-brief-2026-11-11.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — November 10, 2026",
    date: "November 10, 2026",
    type: "futurist",
    description: "Protocol-driven autonomous commerce and physical-AI retrofit layers bypass OEM cycles via machine-to-machine rule-based agents",
    file: "/briefs/futurist-brief-2026-11-10.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — November 07, 2026",
    date: "November 07, 2026",
    type: "tech",
    description: "AI agents become autonomous, targeting interruption cost, while AI stacks with LiDAR and LLM‑native 3D modeling enable site surveys and installation",
    file: "/briefs/weekly-briefing-2026-11-07.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — November 04, 2026",
    date: "November 04, 2026",
    type: "software",
    description: "Open-source AEC stack now powers browser IFC parsing (web‑ifc), MCP‑native CAD tools, and AI‑agent interfaces, reshaping construction",
    file: "/briefs/software-brief-2026-11-04.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — November 03, 2026",
    date: "November 03, 2026",
    type: "futurist",
    description: "AI evolving into a transactional actor that autonomously initiates, negotiates and settles commercial deals across glazing and installation markets",
    file: "/briefs/futurist-brief-2026-11-03.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — October 31, 2026",
    date: "October 31, 2026",
    type: "tech",
    description: "AI agents move to portable hardware using accessibility APIs as security threats emerge across distribution, binary, behavior, and endpoint layers",
    file: "/briefs/weekly-briefing-2026-10-31.html",
    badge: ""
  },


  {
    title: "Weekly Tech Briefing — October 24, 2026",
    date: "October 24, 2026",
    type: "tech",
    description: "Verification infrastructure now a procurement requirement, physical AI agents hardware‑ready, and consumer LiDAR enabling automated site surveys",
    file: "/briefs/weekly-briefing-2026-10-24.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — October 21, 2026",
    date: "October 21, 2026",
    type: "software",
    description: "Key tools this week include ThatOpen Engine and web-ifc, driving browser-native BIM viewing and the rise of open-source AEC cost reduction",
    file: "/briefs/software-brief-2026-10-21.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — October 20, 2026",
    date: "October 20, 2026",
    type: "futurist",
    description: "AI shifting from analytical tool to operational actor, commercial deployments and funding validation reshaping glazing beyond robotics",
    file: "/briefs/futurist-brief-2026-10-20.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — October 17, 2026",
    date: "October 17, 2026",
    type: "tech",
    description: "AI deployment gap narrowing to 18-36 months, verification infrastructure now a procurement must, and physical agents emerging as key frontier",
    file: "/briefs/weekly-briefing-2026-10-17.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — October 14, 2026",
    date: "October 14, 2026",
    type: "software",
    description: "Open-source AEC stack production-ready, providing browser-native BIM viewing, 2D drafting, and AI-driven quantity extraction for glazing at zero cost",
    file: "/briefs/software-brief-2026-10-14.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — October 13, 2026",
    date: "October 13, 2026",
    type: "futurist",
    description: "AI automation of bid, quote, and procurement tasks via back‑channels before on‑site work, exposing underappreciated reliability limits",
    file: "/briefs/futurist-brief-2026-10-13.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — October 10, 2026",
    date: "October 10, 2026",
    type: "tech",
    description: "Verification infrastructure is now required, Typesafe AI's $870M raise highlights trust as a market, and Rust adoption expands to desktop production",
    file: "/briefs/weekly-briefing-2026-10-10.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — October 07, 2026",
    date: "October 07, 2026",
    type: "software",
    description: "ThatOpen Engine v3.4.x and Procore’s BIM Webviewer SDK enable browser‑native BIM for glazing, delivering curtain‑wall parity and web‑first workflows",
    file: "/briefs/software-brief-2026-10-07.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — October 06, 2026",
    date: "October 06, 2026",
    type: "futurist",
    description: "AI evolving from analysis tool to operational actor, alongside quantum computing, novel materials, and human-machine collaboration reshaping industry",
    file: "/briefs/futurist-brief-2026-10-06.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — October 03, 2026",
    date: "October 03, 2026",
    type: "tech",
    description: "Agent infrastructure maturity, small AI models on commodity hardware, and 3D glazing advances are reshaping build-versus-buy decisions for automation",
    file: "/briefs/weekly-briefing-2026-10-03.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — September 30, 2026",
    date: "September 30, 2026",
    type: "software",
    description: "The briefing highlights ThatOpen Engine v3.4.x and Procore BIM Webviewer SDK as browser‑native BIM reaches production, enabling web‑first glazing",
    file: "/briefs/software-brief-2026-09-30.html",
    badge: ""
  },

  {
    title: "Weekly Tech Briefing — September 26, 2026",
    date: "September 26, 2026",
    type: "tech",
    description: "Open-source AI frameworks enable rapid agent deployment, calibrated decision models cut verification barriers, and glazing automation",
    file: "/briefs/weekly-briefing-2026-09-26.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — September 23, 2026",
    date: "September 23, 2026",
    type: "software",
    description: "ThatOpen Engine v3.4.x and web-ifc match desktop BIM for glazing, while Procore and Bentley npm packages erase pioneer risk in browser-native BIM",
    file: "/briefs/software-brief-2026-09-23.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — September 22, 2026",
    date: "September 22, 2026",
    type: "futurist",
    description: "Domain‑specific AI merging with physical systems, driven by energy availability and data‑infrastructure quality across 2026‑2036",
    file: "/briefs/futurist-brief-2026-09-22.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — September 19, 2026",
    date: "September 19, 2026",
    type: "tech",
    description: "Weekly briefing: AI moves to smarter context management, edge AI goes production‑ready, and security hardening becomes a procurement requirement",
    file: "/briefs/weekly-briefing-2026-09-19.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — September 16, 2026",
    date: "September 16, 2026",
    type: "software",
    description: "Browser‑based BIM viewers (ThatOpen Engine, xeokit), collaborative PDF markup, and drone site documentation are now production‑grade for glazing",
    file: "/briefs/software-brief-2026-09-16.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — September 15, 2026",
    date: "September 15, 2026",
    type: "futurist",
    description: "Narrow AI vertical agents accelerating automation of documentation, compliance and estimation in physical industry workflows over the next decade",
    file: "/briefs/futurist-brief-2026-09-15.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — September 12, 2026",
    date: "September 12, 2026",
    type: "tech",
    description: "AI automation, edge AI deployment, rapid domain expertise codification, and a strategic window for Pacific Glazing",
    file: "/briefs/weekly-briefing-2026-09-12.html",
    badge: ""
  },
  {
    title: "Construction Software Brief — September 09, 2026",
    date: "September 09, 2026",
    type: "software",
    description: "Open-source AEC stack (ThatOpen Engine v3.4.x) matches Bluebeam Revu for markup, web-ifc integration, delivering $7,500+ annual licensing savings",
    file: "/briefs/software-brief-2026-09-09.html",
    badge: ""
  },
  {
    title: "Futurist Technology Brief — September 08, 2026",
    date: "September 08, 2026",
    type: "futurist",
    description: "Key signals: AI-driven materials discovery cutting R&D from 15 to 3-5 years, plus robotics, quantum tech, and AI-augmented engineering for glazing",
    file: "/briefs/futurist-brief-2026-09-08.html",
    badge: ""
  },
  {
    title: "Weekly Tech Briefing — September 05, 2026",
    date: "September 05, 2026",
    type: "tech",
    description: "AI is moving to domain‑specific expertise, giving PGC a 90‑day window to capture glazing data while hardening verification and security as a must",
    file: "/briefs/weekly-briefing-2026-09-05.html",
    badge: ""
  },
  {
    title: "Weekly Brief — Teach the tracker one PGC rule",
    date: "September 1, 2026",
    type: "weekly",
    description: "One-hour experiment for Steve Watts: run a real spec through the Submittal Tracker, write every glazing miss as a reusable skill, and see if a second spec catches it without hand-holding.",
    file: "/briefs/weekly-briefing-2026-09-01.html",
    badge: "Latest"
  },
  {
    title: "Book Summary: Hidden Patterns",
    date: "October 6, 2026",
    type: "book",
    description: "Clay Parker Jones on why borrowed best practices fail and how 75 remixable patterns fix the invisible architecture of work: real teams vs co-acting groups, expanded available power, consent over consensus, dissolvable teams, and weekly steering. With practical applications for PGC's Hub team, onboarding, and AI takeoff experiments.",
    file: "/briefs/book-summary-hidden-patterns.html",
  },
  {
    title: "Book Summary: Inside the Box",
    date: "October 5, 2026",
    type: "book",
    description: "David Epstein on why the right limits beat total freedom: Jarrett's broken piano, Murakami's English, General Magic's lack of limits, Mendeleev's deadline, satisficing, and structuring attention. With practical applications for PGC's Hub, submittal tracker, glass calculator, and AI takeoff.",
    file: "/briefs/book-summary-inside-the-box.html",
  },
  {
    title: "Book Summary: Flourish",
    date: "August 31, 2026",
    type: "book",
    description: "Daniel Coyle on flourishing as joyful, meaningful growth shared with others — not a solo productivity hack. Presence (wide-beam attention), group flow, the Rule of the Beautiful Mess, yellow doors of possibility, and practical applications for PGC crews, the submittal tracker, and field huddles.",
    file: "/briefs/book-summary-flourish.html",
  },
  {
    title: "Book Summary: Meditations for Mortals",
    date: "June 7, 2026",
    type: "book",
    description: "Oliver Burkeman on why the quest for self-mastery is a trap: imperfectionism - radical acceptance of your limitations as the gateway to a meaningful life. 28 daily essays covering defeat as liberation, doing things 'dailyish', productivity debt, rules that serve life, starting from sanity, and finishing what you start. With practical applications for running PGC.",
    file: "/briefs/book-summary-meditations-for-mortals.html",
  },
  {
    title: "Book Summary: Tiny Experiments",
    date: "May 17, 2026",
    type: "book",
    description: "Anne-Laure Le Cunff on treating life as a laboratory: drop fixed SMART goals, run time-boxed hypotheses, and let direction emerge from what you learn. Pact structure, procrastination-as-compass, and practical applications for PGC experiments.",
    file: "/briefs/book-summary-tiny-experiments.html",
  },
  {
    title: "Book Summary: Decoding Greatness",
    date: "May 13, 2026",
    type: "book",
    description: "Ron Friedman on reverse-engineering excellence: study top performers, break down their methods, and deliberately practice replicating their patterns. Includes practical applications for PGC in bid proposals, field workflows, client communication, and software evaluation.",
    file: "/briefs/book-summary-decoding-greatness.html",
  },
];

export default function BriefsPage() {
  const [filter, setFilter] = useState<'all' | 'weekly' | 'book'>('all');

  const filteredBriefs = filter === 'all'
    ? briefs
    : briefs.filter(b => b.type === filter);

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'weekly': return 'bg-blue-100 text-blue-800';
      case 'book': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'weekly': return '🛠️';
      case 'book': return '📚';
      default: return '📄';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              🔧 PGC Field Tools
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">
            📰 PGC Intelligence Briefs
          </h1>
          <p className="text-xl text-purple-100 mb-6">
            Book reviews and a single weekly experiment note — not a trend factory.
          </p>

          {/* Filter Tabs */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-white text-purple-700'
                  : 'bg-purple-500 text-white hover:bg-purple-400'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('weekly')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'weekly'
                  ? 'bg-white text-purple-700'
                  : 'bg-purple-500 text-white hover:bg-purple-400'
              }`}
            >
              🛠️ Weekly
            </button>
            <button
              onClick={() => setFilter('book')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'book'
                  ? 'bg-white text-purple-700'
                  : 'bg-purple-500 text-white hover:bg-purple-400'
              }`}
            >
              📚 Books
            </button>
          </div>
        </div>
      </div>

      {/* Briefs List */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="space-y-6">
          {filteredBriefs.map((brief, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{getTypeIcon(brief.type)}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {brief.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Published: {brief.date}
                      </p>
                    </div>
                  </div>
                  {brief.badge && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {brief.badge}
                    </span>
                  )}
                </div>

                <p className="text-gray-600 mb-4">
                  {brief.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(brief.type)}`}>
                    {brief.type.charAt(0).toUpperCase() + brief.type.slice(1)}
                  </span>

                  <a
                    href={brief.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Read Brief
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBriefs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No briefs found for this filter.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2026 Pacific Glazing Corporation • Intelligence Briefs
          </p>
        </div>
      </footer>
    </div>
  );
}
