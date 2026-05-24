'use client';
import { useEffect, useRef, useState } from 'react';

const JOBS = [
  {
    role: 'Salesforce Developer',
    company: 'Artemis ABA Inc',
    location: 'Dallas, TX',
    date: 'Jul 2025 – March 2026',
    color: '0,161,224',
    icon: '⚡',
    bullets: [
      'Built and maintained Salesforce solutions across Sales, Service, and Marketing Clouds using Apex, LWC, and OmniStudio (OmniScripts, Integration Procedures, FlexCards) — improving patient onboarding and care workflows with a 30% efficiency gain.',
      'Developed and enhanced features end-to-end on the Salesforce Care Portal — defined data models, built LWC components, handled bug fixes, and improved existing functionality across the platform.',
      'Integrated Agentforce and Einstein Platform services to automate appointment scheduling, provider reassignment, and case routing — reducing manual effort and improving routing accuracy for clinical operations.',
      'Built a RAG framework inside Salesforce using SOQL-based retrieval and metadata-driven query generation, enabling clinicians to surface relevant patient information faster through context-aware AI responses.',
      'Designed and delivered secure REST and SOAP integrations using OAuth 2.0 and MuleSoft Anypoint Platform to connect Salesforce with external healthcare, billing, and compliance systems.',
      'Led Fonteva AMS customization for membership lifecycle management, event registration, automated renewals, and billing using Apex, Flow, and LWC.',
      'Managed deployments using Jenkins, Copado, Gearset, and SFDX — maintained CI/CD pipelines with zero regression across multiple production releases.',
    ],
    tags: ['Apex', 'LWC', 'OmniStudio', 'Agentforce', 'RAG', 'MuleSoft', 'Fonteva', 'Copado', 'SFDX'],
  },
  {
    role: 'Cloud & System Engineer',
    company: 'Tata Consultancy Services (TCS)',
    location: 'India',
    date: 'Mar 2022 – Jul 2024',
    color: '79,127,255',
    icon: '☁️',
    bullets: [
      'Configured Flows, Validation Rules, Workflow Automation, and Approval Processes to streamline business operations, and designed REST API integrations connecting Salesforce with external enterprise systems for real-time data exchange.',
      'Managed multi-cloud infrastructure across AWS, Azure, and GCP simultaneously — provisioned VMs, configured networking and storage, handled backup and disaster recovery, and kept environments stable across parallel client workloads.',
      'Wrote Python automation scripts and Terraform IaC that cut deployment time from 40 minutes to 8 minutes across 6 production environments, standardizing configuration so every deployment was reproducible and consistent.',
      'Built and maintained Jenkins CI/CD pipelines and GitHub Actions workflows — automated build, test, and deployment processes, enforced quality gates, and maintained a clean release record across all production systems.',
      'Operated Kubernetes container workloads on AWS — managed scaling, health checks, and rollback procedures for distributed microservices handling production traffic across multiple client environments.',
      'Diagnosed SQL performance bottlenecks on datasets over 1M rows, applied query plan analysis and indexing strategies, improving runtime by roughly 60% and eliminating downstream pipeline timeouts that had been causing intermittent failures.',
      'Administered Linux servers across production environments — configured firewalls, SFTP, user access controls, and system monitoring; maintained zero P1 incidents across 2 years by catching issues before they escalated.',
      'Coordinated data restoration and recovery processes for cloud-based geographic datasets, ensuring continuity of operations when source data needed to be corrected or reprocessed.',
    ],
    tags: ['AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes', 'Python', 'Jenkins', 'GitHub Actions', 'Linux'],
  },
  {
    role: 'GIS Data Analyst',
    company: 'Deduce Technologies',
    location: 'India',
    date: 'Sep 2020 – Mar 2022',
    color: '0,245,196',
    icon: '🗺️',
    bullets: [
      'Led GPS-based field data collection across geographic regions using JOSM and field equipment, ensuring accuracy and coverage for enterprise GIS mapping initiatives.',
      'Designed and managed cloud-based GIS data workflows that improved analytics-driven operational insights by 25% — restructured how data moved through the pipeline to reduce manual handoffs and improved processing speed.',
      'Built a data validation framework that cut mapping and data errors by 45% across 500K+ records — replaced ad hoc manual checks with automated rule-based validation and systematic error classification, catching issues at ingestion rather than downstream.',
      'Maintained compliance with GIS data quality standards and best practices across all data collection and processing work, producing clean datasets that met accuracy requirements for enterprise clients.',
      'Coordinated data restoration and recovery processes for cloud-based geographic datasets, ensuring continuity of operations when source data needed to be corrected or reprocessed.',
    ],
    tags: ['GIS', 'JOSM', 'GPS Field Data', 'Cloud Pipelines', 'Data Validation', 'SQL'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState<number>(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} style={{ padding: '7rem 1.5rem', position: 'relative', zIndex: 1, background: 'rgba(7,7,26,0.4)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Career</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '-0.03em' }}>
            Work <span className="grad-text">Experience</span>
          </h2>
        </div>

        <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: 8, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, var(--accent), var(--accent2), rgba(0,245,196,0.3), transparent)' }} />

          {JOBS.map((job, i) => (
            <div
              key={job.company}
              className={`fade-up ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s`, marginBottom: '2rem', position: 'relative', cursor: 'pointer' }}
              onClick={() => setExpanded(expanded === i ? -1 : i)}
            >
              {/* Dot */}
              <div style={{ position: 'absolute', left: -2.45 * 16, top: 22, width: 16, height: 16, borderRadius: '50%', background: `rgb(${job.color})`, boxShadow: `0 0 16px rgba(${job.color},0.7)`, zIndex: 2, border: '2px solid var(--bg)' }} />

              {/* Card */}
              <div className="glass" style={{
                borderRadius: '16px', padding: '1.5rem',
                borderColor: expanded === i ? `rgba(${job.color},0.35)` : 'rgba(79,127,255,0.12)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                boxShadow: expanded === i ? `0 16px 50px rgba(0,0,0,0.3), 0 0 25px rgba(${job.color},0.1)` : 'none',
              }}>
                {/* Header */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 42, height: 42, borderRadius: '10px', background: `rgba(${job.color},0.1)`, border: `0.5px solid rgba(${job.color},0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                      {job.icon}
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1.05rem' }}>{job.role}</div>
                      <div style={{ fontSize: '0.85rem', color: `rgb(${job.color})`, marginTop: '0.15rem' }}>{job.company} · {job.location}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ fontSize: '0.73rem', color: 'var(--muted)', padding: '0.25rem 0.75rem', background: `rgba(${job.color},0.08)`, borderRadius: '100px', border: `0.5px solid rgba(${job.color},0.2)`, letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
                      {job.date}
                    </div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.8rem', transition: 'transform 0.25s', transform: expanded === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</div>
                  </div>
                </div>

                {/* Expanded bullets */}
                <div style={{ overflow: 'hidden', maxHeight: expanded === i ? '1200px' : 0, transition: 'max-height 0.5s cubic-bezier(0.16,1,0.3,1)', opacity: expanded === i ? 1 : 0, transitionProperty: 'max-height, opacity' }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1.25rem', marginBottom: '1.25rem' }}>
                    {job.bullets.map((b, bi) => (
                      <li key={bi} style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.2rem', position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 0, color: `rgb(${job.color})`, fontWeight: 700, fontSize: '1rem' }}>›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {job.tags.map(t => (
                      <span key={t} style={{ fontSize: '0.68rem', padding: '0.2rem 0.65rem', borderRadius: '100px', background: `rgba(${job.color},0.08)`, border: `0.5px solid rgba(${job.color},0.2)`, color: `rgb(${job.color})`, letterSpacing: '0.06em' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
