import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import SectionHeader from './SectionHeader';

const experiences = [
  {
    company: 'Jio Platforms Limited',
    role: 'Predictive Analyst Intern',
    period: 'Jun 2026 – Aug 2026',
    location: 'Mumbai, India',
    type: 'Internship',
    achievements: [
      'Built a Python (Pandas, Scikit-Learn) predictive pipeline scoring ~920 personnel across 10 capabilities to isolate 184 top-performing profiles, validated via sentiment triangulation (r ≈ 0.52) to lift reliability by ~18%.',
      'Established distinct Manager and Senior Leadership competency benchmarks via cross-file name reconciliation and >=20-point gap diagnostics to isolate key strategic differentiators.',
      'Facilitated internal workshops on prompt engineering and LLM workflows; designed a tiered survey (Mann-Whitney U), Power BI (DAX) + 7-tab HTML decision dashboard, and 14-slide story-mode executive decks.',
    ],
  },
  {
    company: 'OrgaKnow',
    role: 'Data Science Intern – AI Solution Architect',
    period: 'Dec 2025 – Feb 2026',
    location: 'India',
    type: 'Internship',
    achievements: [
      'Engineered automated data intake, cleaning, and schema validation pipelines across 10,000+ records using Python REST APIs and Microsoft Power Platform, cutting manual preparation effort by 35%.',
      'Developed Proof of Concept (PoC) Streamlit applications monitoring operational requests, SLA metrics, and risk anomalies across live enterprise workflows.',
      'Presented monthly KPI storytelling decks and diagnostic summaries at leadership reviews, translating quantitative findings into clear operational actions.',
    ],
  },
  {
    company: 'BJT Global',
    role: 'Analyst',
    period: 'Dec 2023 – Aug 2024',
    location: 'India',
    type: 'Full-time',
    achievements: [
      'Consolidated recurring enterprise metrics from internal systems into automated reporting pipelines using Excel Power Query and Python scripts, eliminating manual data collation.',
      'Standardised the service catalogue and process SOPs across six core operational workflows, closing control gaps and establishing an annual audit review cadence.',
    ],
  },
  {
    company: 'Barbeque Nation Hospitality',
    role: 'MT – Asst. Manager (L&D Operations)',
    period: 'Jun 2022 – Oct 2023',
    location: 'India',
    type: 'Full-time',
    achievements: [
      'Coordinated ZingHR, Frontlyne, and Betterplace platform rollouts with training SOPs and completion tracking across 5,000+ multi-unit personnel.',
      'Automated multi-branch spreadsheet workflows using Excel Dynamic Arrays and lookup logic to unify site records, cutting computation turnaround and streamlining quarterly compliance audits.',
      'Mapped end-to-end frontline workflows across multi-unit sites to reduce customer wait time by 12%; produced executive scorecards and KPI trackers for regional stakeholders.',
    ],
  },
];

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id="experience"
      ref={ref as React.RefObject<HTMLElement>}
      className={`container-lux py-24 md:py-32 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <SectionHeader
        index="05"
        eyebrow="Work Experience"
        title="Professional Experience &"
        italic="Industry Internships."
        description="2 Years and 5 Months of verified industry experience across predictive modeling, automated ETL data engineering, and operational KPI analytics."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical rail */}
        <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-border to-transparent" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <div key={exp.company} className="relative pl-12 md:pl-16 group">
              {/* Node */}
              <div className="absolute left-0 top-1">
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-2xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-lg group-hover:border-indigo-500 transition-colors">
                  <Briefcase className="w-4 h-4 text-indigo-400" />
                </div>
              </div>

              <div className="bg-slate-900/60 backdrop-blur-xl border border-white/[0.08] hover:border-indigo-500/30 rounded-3xl p-6 md:p-8 transition-all duration-300 shadow-xl">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="mono text-[10px] uppercase tracking-wider text-indigo-400 font-semibold px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white font-sans">{exp.company}</h3>
                    <div className="mt-1 text-sm md:text-base font-medium text-indigo-300">{exp.role}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mt-5">
                  {exp.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
