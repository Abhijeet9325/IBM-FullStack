import React, { useEffect, useState } from 'react';
import {
  Search,
  HelpCircle,
  Globe,
  Bell,
  CheckCircle2,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Award,
  X,
  ExternalLink
} from 'lucide-react';

const COURSE_PDF_MAP = {
  'Introduction to HTML, CSS, & JavaScript': '/Coursera 6F9CKWL3L9L0.pdf',
  'Getting Started with Git and GitHub': '/Coursera MZXP4CSKPBIU.pdf',
  'Developing Front-End Apps with React': '/Coursera QKXDVTL6B2LB.pdf',
  'Developing Back-End Apps with Node.js and Express': '/Coursera 7GZQVUHASSPE.pdf.pdf',
  'Python for Data Science & AI: Hands-On Development': '/Coursera MWCJ3HNW68T9.pdf.pdf',
  'Build & Deploy AI Applications with Python & Flask': '/Coursera HLFWW7KSLFT9.pdf.pdf',
  'Django Application Development with SQL and Databases': '/Coursera GDNYC3M6NMXQ.pdf.pdf',
  'Introduction to Containers w/ Docker, Kubernetes & OpenShift': '/Coursera E8JJ8UXBRT7Y.pdf.pdf',
  'Application Development using Microservices and Serverless': '/Coursera SRUU9EMQQUKH.pdf.pdf'
};

const DEFAULT_LEARNING_DATA = {
  user: {
    name: 'Abhijit',
    fullName: 'ABHIJIT VILAS WANKHADE',
    organization: 'Vishwakarma Institute of Technology',
    initials: 'A'
  },
  inProgress: [],
  saved: [],
  completed: [
    {
      id: 'ibm-fullstack',
      title: 'IBM Full Stack Software Developer',
      badge: 'Credit',
      provider: 'IBM',
      offeredBy: 'Vishwakarma Institute of Technology',
      logoType: 'ibm',
      totalCourses: 15,
      courses: [
        'Introduction to Software Engineering',
        'Introduction to Cloud Computing',
        'Introduction to HTML, CSS, & JavaScript',
        'Getting Started with Git and GitHub',
        'Developing Front-End Apps with React',
        'Developing Back-End Apps with Node.js and Express',
        'Python for Data Science & AI: Hands-On Development',
        'Build & Deploy AI Applications with Python & Flask',
        'Django Application Development with SQL and Databases',
        'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
        'Application Development using Microservices and Serverless',
        'Full Stack Application Development Capstone Project',
        'Full Stack Software Developer Assessment',
        'Generative AI: Elevate your Software Development Career',
        'Software Developer Career Guide and Interview Preparation'
      ].map((title, idx) => ({
        id: `ibm-c-${idx + 1}`,
        number: idx + 1,
        title,
        status: 'Complete'
      }))
    },
    {
      id: 'iese-management',
      title: 'Foundations of Management',
      badge: 'Credit',
      provider: 'IESE Business School',
      offeredBy: 'Vishwakarma Institute of Technology',
      logoType: 'iese',
      totalCourses: 5,
      courses: [
        'Accounting: Principles of Financial Accounting',
        'Finance for Managers',
        'Marketing: Customer Needs and Wants',
        'Organizational Behavior: How to Manage People',
        'Analysis of Business Problems'
      ].map((title, idx) => ({
        id: `iese-c-${idx + 1}`,
        number: idx + 1,
        title,
        status: 'Complete'
      }))
    }
  ],
  certificates: [
    {
      id: 'cert-ibm-fullstack',
      category: 'Professional Certificate',
      title: 'IBM Full Stack Software Developer',
      issuer: 'IBM',
      completedDate: 'October 2026',
      exactDate: 'Oct 29, 2026',
      courseCount: '15 Courses',
      pdfUrl: '/ibm-full-stack-software-developers.pdf',
      thumbnailUrl: '/ibm-full-stack-thumbnail.jpg',
      verifyUrl: 'https://coursera.org/verify/professional-cert/IBM-FULLSTACK-2026',
      description:
        'The earner of this Professional Certificate has completed 15 courses on various Application Development and Cloud technologies and is now equipped with the skills and know how to undertake challenges of Developing Cloud Native Applications.',
      signatory: 'Antonio Cangiano',
      signatoryRole: 'Director, IBM Skills Network'
    },
    {
      id: 'cert-iese-management',
      category: 'Specialization',
      title: 'Foundations of Management Specialization',
      issuer: 'IESE Business School',
      completedDate: 'December 2026',
      exactDate: 'Dec 4, 2026',
      courseCount: '5 Courses',
      pdfUrl: '/management main certificate.pdf',
      verifyUrl: 'https://coursera.org/verify/specialization/IESE-MGMT-2026',
      description:
        "The Foundations of Management specialization's goal is to open a window to the world for management for people with either very basic or no prior business knowledge.",
      signatory: 'Jordi Canals',
      signatoryRole: 'Professor of Strategic Management, IESE Business School'
    }
  ],
  stats: {
    month: 'December 2026',
    activeDay: 9,
    completedGoalDay: 4,
    dailyGoalsCompleted: 1,
    itemsCompleted: 7,
    minutesLearned: 50
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('completed');
  const [data, setData] = useState(DEFAULT_LEARNING_DATA);
  const [selectedCert, setSelectedCert] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/learning')
      .then((res) => res.json())
      .then((json) => {
        if (Array.isArray(json.certificates)) {
          json.certificates = json.certificates.map((cert) => {
            if (cert.id === 'cert-ibm-fullstack') {
              return {
                ...cert,
                thumbnailUrl: cert.thumbnailUrl || '/ibm-full-stack-thumbnail.jpg',
                pdfUrl: cert.pdfUrl || '/ibm-full-stack-software-developers.pdf'
              };
            }
            if (cert.id === 'cert-iese-management') {
              return {
                ...cert,
                pdfUrl: cert.pdfUrl || '/management main certificate.pdf'
              };
            }
            return cert;
          });
        }
        setData(json);
      })
      .catch(() => {
        setData((prev) => prev || DEFAULT_LEARNING_DATA);
      });
  }, []);

  const showNotification = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddToLinkedIn = async (title, issuer) => {
    try {
      const res = await fetch('http://localhost:5000/api/linkedin/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, issuer })
      });
      const result = await res.json();
      showNotification(result.message);
    } catch {
      showNotification(`Ready to add "${title}" to LinkedIn profile.`);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-600 font-sans">
        Loading My Learning Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1f1f1f] font-sans flex flex-col">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0056d2] text-white px-4 py-3 rounded-md shadow-lg text-sm font-medium">
          {toast}
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-30">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              <img
                src="/vi-logo.png"
                alt="Vishwakarma Institutes"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>

            <button className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#0056d2] px-1 py-1.5 rounded shrink-0">
              Explore <ChevronDown className="w-4 h-4" />
            </button>

            <a
              href="#my-learning"
              className="text-sm font-semibold text-[#0056d2] whitespace-nowrap shrink-0"
            >
              My Learning
            </a>

            <div className="relative flex-1 max-w-[460px] hidden md:block">
              <input
                type="text"
                placeholder={`Search ${data.user.organization} learnin...`}
                className="w-full h-11 pl-5 pr-12 rounded-full border border-gray-300 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:border-[#0056d2]"
              />
              <button className="absolute right-1 top-1 w-9 h-9 rounded-full bg-[#0056d2] text-white flex items-center justify-center hover:bg-[#00419e]">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-gray-600 shrink-0">
            <button className="md:hidden hover:text-gray-900">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden sm:inline-flex hover:text-gray-900">
              <HelpCircle className="w-5 h-5" />
            </button>
            <button className="hidden sm:inline-flex hover:text-gray-900">
              <Globe className="w-5 h-5" />
            </button>
            <button className="hover:text-gray-900">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-[#00255d] text-white flex items-center justify-center text-sm font-semibold">
              {data.user.initials}
            </div>
          </div>
        </div>
      </header>

      {/* Greeting Banner */}
      {(activeTab === 'in-progress' || activeTab === 'completed') && (
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 pt-7 sm:pt-9 pb-4 sm:pb-5 flex items-center justify-between gap-4">
          <div className="flex flex-col items-start gap-3">
            <div className="w-8 h-8 text-xs rounded-full bg-[#00255d] text-white flex items-center justify-center font-semibold shrink-0">
              {data.user.initials}
            </div>
            <h1 className="text-2xl sm:text-[28px] font-semibold text-[#1f1f1f] tracking-tight">
              Good morning, {data.user.name}
            </h1>
          </div>

          <svg className="w-56 h-36 hidden sm:block" viewBox="0 0 240 155" fill="none">
            {/* Back & Right Pine Trees */}
            <rect x="148" y="68" width="5" height="16" fill="#78350f" />
            <polygon points="150.5,24 137,56 164,56" fill="#65a30d" />
            <polygon points="150.5,38 134,72 167,72" fill="#4d7c0f" />

            {/* Purple Isometric Platform */}
            <polygon points="105,82 155,56 205,82 155,108" fill="#ede9fe" />
            <polygon points="105,82 155,108 155,122 105,96" fill="#8b5cf6" />
            <polygon points="155,108 205,82 205,96 155,122" fill="#5b21b6" />

            {/* Yellow Archway / Door */}
            <path d="M150 74 V38 C150 22, 180 22, 180 38 V74 Z" fill="#fbbf24" />
            <path d="M156 74 V42 C156 31, 174 31, 174 42 V74 Z" fill="#f59e0b" />
            <path d="M159 74 V46 C159 38, 171 38, 171 46 V74 Z" fill="#fef3c7" />
            <circle cx="168" cy="58" r="2" fill="#b45309" />

            {/* Front Right Pine Tree */}
            <rect x="193" y="80" width="5" height="16" fill="#78350f" />
            <polygon points="195.5,36 182,68 209,68" fill="#65a30d" />
            <polygon points="195.5,50 179,84 212,84" fill="#4d7c0f" />

            {/* Purple Roll / Scroll on Platform */}
            <ellipse cx="136" cy="70" rx="14" ry="8" fill="#a78bfa" />
            <ellipse cx="128" cy="74" rx="12" ry="7" fill="#c4b5fd" />

            {/* Isometric Steps / Bridge */}
            <polygon points="82,118 122,97 136,104 96,125" fill="#ddd6fe" />
            <line x1="88" y1="115" x2="102" y2="122" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="96" y1="111" x2="110" y2="118" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="104" y1="107" x2="118" y2="114" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="112" y1="103" x2="126" y2="110" stroke="#8b5cf6" strokeWidth="2" />

            {/* Milestone Base & Yellow Pin */}
            <polygon points="58,125 76,116 94,125 76,134" fill="#c4b5fd" />
            <polygon points="58,125 76,134 76,143 58,134" fill="#7c3aed" />
            <polygon points="76,134 94,125 94,134 76,143" fill="#4c1d95" />
            <circle cx="76" cy="122" r="9" fill="#facc15" />
            <circle cx="76" cy="122" r="3.5" fill="#ffffff" />

            {/* Left Round Tree */}
            <rect x="52" y="102" width="4" height="14" fill="#78350f" />
            <ellipse cx="54" cy="90" rx="10" ry="15" fill="#4d7c0f" />
            <ellipse cx="52" cy="87" rx="7" ry="11" fill="#65a30d" />
          </svg>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 mt-2">
        <div className="flex items-center gap-6 sm:gap-8 border-b border-gray-200 text-sm overflow-x-auto whitespace-nowrap">
          {[
            { key: 'in-progress', label: 'In Progress' },
            { key: 'completed', label: 'Completed' },
            { key: 'saved', label: 'Saved' },
            { key: 'certificates', label: 'Certificates & Badges' }
          ].map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 font-medium transition-colors relative ${
                  isActive
                    ? 'text-gray-900 font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-900 rounded-t" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Body */}
      <main className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-7 flex-1">
        {/* TAB 1: IN PROGRESS */}
        {activeTab === 'in-progress' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 border border-gray-200 rounded-lg p-12 text-center bg-white">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0056d2] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                No courses currently in progress
              </h2>
              <p className="text-sm text-gray-600 mt-1 max-w-md mx-auto">
                All your enrolled courses have been completed! Switch to the{' '}
                <button
                  onClick={() => setActiveTab('completed')}
                  className="text-[#0056d2] font-medium hover:underline"
                >
                  Completed
                </button>{' '}
                tab to view your credentials and certificates.
              </p>
            </div>

            <aside className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-5 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-sm text-gray-900">
                    {data.stats.month}
                  </span>
                  <div className="flex items-center gap-2 text-gray-500">
                    <ChevronLeft className="w-4 h-4 cursor-pointer" />
                    <ChevronRight className="w-4 h-4 cursor-pointer" />
                  </div>
                </div>

                <div className="grid grid-cols-7 text-center text-[11px] text-gray-500 mb-2">
                  {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 text-center text-xs gap-y-2 text-gray-700">
                  <span />
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const isToday = day === data.stats.activeDay;
                    const isGoal = day === data.stats.completedGoalDay;
                    return (
                      <div key={day} className="flex items-center justify-center">
                        <span
                          className={`w-7 h-7 flex items-center justify-center rounded-full ${
                            isToday
                              ? 'border border-purple-600 text-purple-700 font-semibold'
                              : isGoal
                              ? 'underline decoration-purple-600 decoration-2 font-semibold'
                              : ''
                          }`}
                        >
                          {day}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[10px] text-gray-500 mt-4 pt-3 border-t border-gray-100">
                  <span>— 1+ daily goals completed</span>
                  <span>— All daily goals completed</span>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-800 mb-3">Last 4 weeks</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="text-xl font-bold text-gray-900">
                        {data.stats.dailyGoalsCompleted}
                      </div>
                      <div className="text-[11px] text-gray-500 leading-tight">
                        Daily goals completed
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">
                        {data.stats.itemsCompleted}
                      </div>
                      <div className="text-[11px] text-gray-500 leading-tight">
                        Items completed
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">
                        {data.stats.minutesLearned}
                      </div>
                      <div className="text-[11px] text-gray-500 leading-tight">
                        Minutes learned
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-5 bg-white">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Recent Certificates and Badges
                </h3>
                <div className="space-y-4">
                  {data.certificates.map((cert) => (
                    <div key={cert.id} className="flex items-start gap-3">
                      <div className="w-11 h-11 border border-gray-200 rounded flex items-center justify-center shrink-0 text-[10px] font-bold text-gray-700 bg-gray-50">
                        {cert.issuer === 'IBM' ? 'IBM' : 'IESE'}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-900 leading-snug">
                          {cert.title}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-[11px] font-medium text-[#0056d2]">
                          <button
                            onClick={() => handleAddToLinkedIn(cert.title, cert.issuer)}
                            className="hover:underline"
                          >
                            Add to LinkedIn
                          </button>
                          <button
                            onClick={() => setSelectedCert(cert)}
                            className="hover:underline"
                          >
                            View certificate
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: COMPLETED */}
        {activeTab === 'completed' && (
          <div className="space-y-8">
            {data.completed.map((program) => (
              <section key={program.id}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 border border-gray-200 rounded-md flex items-center justify-center bg-white overflow-hidden shrink-0">
                    {program.logoType === 'ibm' ? (
                      <img
                        src="/ibm-logo-vector-black-download-115739659102sswvuvhya.jpg"
                        alt="IBM"
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-[9px] font-extrabold tracking-tight text-[#b91c1c]">
                        IESE
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-[15px] font-semibold text-[#1f1f1f]">
                        {program.title}
                      </h2>
                      <span className="bg-[#00255d] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {program.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#636363]">
                      Offered by {program.offeredBy}
                    </p>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-xl divide-y divide-gray-200 bg-white overflow-hidden">
                  {program.courses.map((course) => (
                    <div
                      key={course.id}
                      className="px-5 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 hover:bg-gray-50/60 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3.5">
                          <CheckCircle2 className="w-7 h-7 text-[#137333] fill-[#137333] stroke-white shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[15px] font-semibold text-[#1f1f1f]">
                              {course.title}
                            </div>
                            <div className="text-[13px] text-[#636363] mt-0.5">
                              Course {course.number} of {program.totalCourses} ·{' '}
                              {course.status}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-7 pl-[42px] mt-3.5">
                          <button
                            onClick={() =>
                              handleAddToLinkedIn(course.title, program.provider)
                            }
                            className="bg-[#0056d2] hover:bg-[#00419e] text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-colors"
                          >
                            Add to LinkedIn
                          </button>
                          <button
                            onClick={() => {
                              const coursePdf = COURSE_PDF_MAP[course.title];
                              if (coursePdf) {
                                setSelectedCert({
                                  id: course.id,
                                  title: course.title,
                                  pdfUrl: coursePdf
                                });
                              } else {
                                const cert =
                                  data.certificates.find((c) =>
                                    c.title.includes(program.title)
                                  ) || data.certificates[0];
                                setSelectedCert(cert);
                              }
                            }}
                            className="text-[13px] font-semibold text-[#0056d2] hover:underline"
                          >
                            View certificate
                          </button>
                        </div>
                      </div>

                      <button className="text-[#0056d2] hover:bg-blue-50 p-1.5 rounded-full shrink-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex items-center justify-center gap-4 pt-2 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <span>Results per page:</span>
                <button className="font-semibold text-gray-900 flex items-center gap-0.5">
                  20 <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <ChevronLeft className="w-4 h-4 text-gray-400" />
                <span className="font-semibold text-gray-900 border-b-2 border-gray-900 px-1">
                  1
                </span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SAVED */}
        {activeTab === 'saved' && (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <svg className="w-64 h-44 mb-6" viewBox="0 0 260 180" fill="none">
              <polygon points="95,125 130,107 165,125 130,143" fill="#e9d5ff" />
              <polygon points="95,125 130,143 130,162 95,144" fill="#a855f7" />
              <polygon points="130,143 165,125 165,144 130,162" fill="#6b21a8" />
              <polygon points="125,105 160,87 195,105 160,123" fill="#f3e8ff" />
              <polygon points="125,105 160,123 160,140 125,122" fill="#c084fc" />
              <polygon points="160,123 195,105 195,122 160,140" fill="#7e22ce" />
              <line x1="158" y1="92" x2="198" y2="72" stroke="#9333ea" strokeWidth="3" />
              <line x1="172" y1="100" x2="212" y2="80" stroke="#9333ea" strokeWidth="3" />
              <ellipse cx="185" cy="88" rx="12" ry="6" fill="#111827" />
              <circle cx="185" cy="65" r="14" fill="#facc15" />
              <circle cx="185" cy="65" r="5" fill="#ffffff" />
              <path
                d="M195 55 C195 35, 225 35, 225 55 L225 78 L195 78 Z"
                fill="#4c1d95"
              />
              <path
                d="M180 45 C180 28, 205 28, 205 45 L225 55 L195 78 L180 68 Z"
                fill="#c4b5fd"
              />
              <rect x="85" y="102" width="4" height="32" fill="#1f2937" />
              <polygon points="68,92 98,82 98,104 68,114" fill="#3b82f6" />
              <path
                d="M76 101 L89 96 M85 93 L90 96 L86 101"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <h2 className="text-2xl font-semibold text-gray-900">
              Save courses to find them here
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Browse the catalog and bookmark courses or specializations you are
              interested in.
            </p>
          </div>
        )}

        {/* TAB 4: CERTIFICATES & BADGES */}
        {activeTab === 'certificates' && (
          <div className="space-y-8">
            <div className="border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div className="space-y-1.5 max-w-3xl">
                <h2 className="text-base font-semibold text-gray-900">Verify My ID</h2>
                <p className="text-sm text-gray-700">
                  ID verification is required for select courses, including Degree and
                  MasterTrack Certificate programs. Verify your name with your
                  government-issued ID to make sure you earn your certificate when you
                  complete your courses.
                </p>
                <p className="text-xs text-gray-500 pt-1">
                  Note: Upon clicking Verify My ID, you will be taken to a third party
                  service &quot;Persona&quot; to securely complete the verification
                  process. If you need any assistance completing the ID verification,
                  please visit our{' '}
                  <a href="#help" className="text-[#0056d2] underline">
                    help center
                  </a>
                </p>
              </div>
              <button
                onClick={() => showNotification('Redirecting to Persona ID Verification...')}
                className="border border-[#0056d2] text-[#0056d2] hover:bg-blue-50 font-semibold text-sm px-5 py-2.5 rounded shrink-0"
              >
                Verify My ID
              </button>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Professional Certificates &amp; Specializations
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="border border-gray-200 rounded-lg p-4 bg-white flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div
                        onClick={() => setSelectedCert(cert)}
                        className="border border-gray-200 rounded bg-[#f8fafc] aspect-[1.41/1] w-full mb-4 flex overflow-hidden cursor-pointer relative group"
                      >
                        {(cert.thumbnailUrl ||
                          (cert.id === 'cert-ibm-fullstack' &&
                            '/ibm-full-stack-thumbnail.jpg')) ? (
                          <img
                            src={
                              cert.thumbnailUrl ||
                              '/ibm-full-stack-thumbnail.jpg'
                            }
                            alt={cert.title}
                            className="w-full h-full object-cover bg-white"
                          />
                        ) : cert.pdfUrl ? (
                          <div className="w-full h-full overflow-hidden relative bg-white">
                            <iframe
                              src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                              title={`${cert.title} thumbnail`}
                              className="w-[334%] h-[334%] scale-[0.3] origin-top-left border-0 pointer-events-none bg-white"
                              scrolling="no"
                            />
                          </div>
                        ) : (
                          <>
                            <div className="w-12 bg-[#334155] text-white flex flex-col items-center justify-between py-3 px-1">
                              <div className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center text-[7px] text-center leading-tight">
                                coursera
                              </div>
                              <span className="text-[7px] text-gray-200 text-center">
                                {cert.courseCount}
                              </span>
                            </div>
                            <div className="p-3 flex-1 flex flex-col justify-center">
                              <div className="text-[10px] font-extrabold text-gray-800 mb-1">
                                {cert.issuer}
                              </div>
                              <div className="text-[7px] text-gray-500">{cert.exactDate}</div>
                              <div className="text-[8px] font-bold text-gray-900 mt-0.5">
                                {data.user.fullName}
                              </div>
                              <div className="text-[9px] font-bold text-gray-900 mt-1 leading-tight">
                                {cert.title}
                              </div>
                              <p className="text-[6px] text-gray-500 mt-1 line-clamp-3">
                                {cert.description}
                              </p>
                            </div>
                          </>
                        )}
                      </div>

                      <h4 className="text-sm font-semibold text-gray-900 leading-snug">
                        {cert.title}
                      </h4>
                    </div>

                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-4 text-xs font-semibold text-[#0056d2]">
                        <button
                          onClick={() => handleAddToLinkedIn(cert.title, cert.issuer)}
                          className="hover:underline"
                        >
                          Add to LinkedIn
                        </button>
                        <button
                          onClick={() => setSelectedCert(cert)}
                          className="hover:underline"
                        >
                          View certificate
                        </button>
                      </div>
                      <div className="text-xs text-gray-600">{cert.issuer}</div>
                      <div className="text-xs text-gray-500">
                        Completed {cert.completedDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#f5f5f5] border-t border-gray-200 mt-16 py-12 px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-xs text-gray-600">
          <div>
            <h4 className="font-semibold text-gray-900 text-sm mb-3">Coursera</h4>
            <ul className="space-y-2">
              <li>About</li>
              <li>Leadership</li>
              <li>Careers</li>
              <li>Catalog</li>
              <li>Coursera Plus</li>
              <li>Professional Certificates</li>
              <li>Degrees</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm mb-3">Community</h4>
            <ul className="space-y-2">
              <li>Learners</li>
              <li>Partners</li>
              <li>Beta Testers</li>
              <li>Blog</li>
              <li>The Coursera Podcast</li>
              <li>Tech Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm mb-3">More</h4>
            <ul className="space-y-2">
              <li>Press</li>
              <li>Investors</li>
              <li>Terms</li>
              <li>Privacy</li>
              <li>Help</li>
              <li>Accessibility</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm mb-3">Mobile App</h4>
            <div className="space-y-2.5">
              <div className="bg-black text-white px-3 py-2 rounded-md w-36 text-center font-semibold">
                App Store
              </div>
              <div className="bg-black text-white px-3 py-2 rounded-md w-36 text-center font-semibold">
                Google Play
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Certificate Modal Viewer */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 z-10 bg-white rounded-full p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedCert.pdfUrl ? (
              <div className="w-full bg-gray-100">
                <iframe
                  src={selectedCert.pdfUrl}
                  title={selectedCert.title}
                  className="w-full h-[80vh]"
                />
              </div>
            ) : (
            <div className="flex flex-col md:flex-row min-h-[460px]">
              <div className="w-full md:w-52 bg-[#374151] text-white p-6 flex flex-col justify-between items-center text-center">
                <div className="w-24 h-24 rounded-full border-2 border-white flex flex-col items-center justify-center p-2">
                  <span className="text-[8px] uppercase tracking-widest">
                    Learning Without Limits
                  </span>
                  <span className="font-bold text-sm my-1">coursera</span>
                  <span className="text-[7px] uppercase tracking-wider">
                    {selectedCert.category}
                  </span>
                </div>

                <div className="my-4">
                  <div className="text-xs font-semibold border-b border-gray-500 pb-2 mb-2">
                    {selectedCert.courseCount}
                  </div>
                  <p className="text-[10px] text-gray-300">
                    Verified Online Credential
                  </p>
                </div>

                <Award className="w-6 h-6 text-gray-300" />
              </div>

              <div className="flex-1 p-8 md:p-10 flex flex-col justify-between bg-white">
                <div>
                  <div className="text-3xl font-extrabold tracking-widest text-gray-900 mb-6">
                    {selectedCert.issuer}
                  </div>

                  <p className="text-xs text-gray-500">{selectedCert.exactDate}</p>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1">
                    {data.user.fullName}
                  </h2>
                  <p className="text-xs text-gray-600 mt-1">
                    has successfully completed the online {selectedCert.category}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-3 mb-4">
                    {selectedCert.title}
                  </h3>

                  <p className="text-xs text-gray-700 leading-relaxed">
                    {selectedCert.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="font-serif italic text-lg text-gray-800">
                      {selectedCert.signatory}
                    </div>
                    <div className="text-[11px] font-semibold text-gray-700">
                      {selectedCert.signatoryRole}
                    </div>
                  </div>

                  <div className="text-right text-[10px] text-gray-500">
                    <div>Verify this certificate at:</div>
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0056d2] underline inline-flex items-center gap-1"
                    >
                      {selectedCert.verifyUrl} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
