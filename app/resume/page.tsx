export default function ResumePage() {
  const resume = {
    name: 'Paige Blum',
    role: 'AI Engineer',
    location: 'Los Angeles, CA',
    phone: '310-740-7903',
    email: 'paigemblum@gmail.com',
    linkedin: 'https://www.linkedin.com/in/paige-blum/',
    summary:
      'AI Engineer at Microsoft’s Infinity Ward working on AI vehicle and dialogue systems, focusing on scalable systems, applied machine learning, real‑time simulation and creative media.',
    experience: [
      {
        role: 'AI Engineer',
        company: 'Microsoft | Infinity Ward (Call of Duty)',
        location: 'Los Angeles, CA',
        time: 'May 2024 – Present (Full‑time), May – August 2023 (Internship)',
        bullets: [
          'Lead engineer on AI vehicle and dialogue systems, ensuring reliability and low latency across 100M+ concurrent users.',
          'Collaborate with cross‑functional teams to integrate real‑time, event‑driven systems on Modern Warfare and Black Ops franchises.',
          'Supervised and mentored interns on reinforcement learning projects for tactical decision making.',
          'Developed a machine learning algorithm that improved animation pose‑detection accuracy by 85%.',
        ],
      },
      {
        role: 'Part‑Time Software Engineer',
        company: 'LiveTime (Event Networking Startup)',
        location: 'Remote',
        time: 'March 2025 – Present',
        bullets: [
          'Built a prototype recommendation engine with integrated data sources, including an event‑seeding pipeline for new campus launches.',
          'Designed a full‑stack analytics platform for sponsors to track return on investment.',
        ],
      },
      {
        role: 'Data Analytics Intern',
        company: 'Novacoast',
        location: 'Remote',
        time: 'May – August 2022',
        bullets: [
          'Designed and built ETL pipelines to advise the company on internal employee performance analytics.',
          'Presented findings bi‑weekly to the leadership team.',
        ],
      },
      {
        role: 'Radio Host & Board Member',
        company: 'WRCU 90.1 FM, Rabbit Hole Radio',
        location: 'Hamilton, NY',
        time: 'September 2020 – May 2024',
        bullets: [
          'Co‑hosted an hour‑long weekly radio show broadcast throughout campus and on local radio.',
          'Served on the station’s board and radio club from 2022–2024.',
        ],
      },
    ],
    education: [
      {
        degree:
          'Bachelor of Science in Computer Science, Summa Cum Laude',
        school: 'Colgate University',
        location: 'Hamilton, NY',
        time: 'May 2024',
        details: [
          'Relevant coursework: Data Structures and Algorithms, Discrete Structures of Mathematics, Computer Systems, Artificial Neural Networks and Deep Learning, Computing & Society, AI Explorations in Media Senior Capstone Seminar.',
          'Languages & Tools: Python, C++, Java, JavaScript, SQL, Next.js, TensorFlow, PyTorch, Git, PostgreSQL, PowerBI, Tableau.',
          'Focus areas: Scalable systems, applied ML, real‑time simulation, animation‑centric engineering, data analysis and visualization.',
        ],
      },
    ],
    awards: [
      'Dean’s List (2020–2024)',
      'AspireIT: Peer‑led Computing Education Grant ($3,000)',
      'Bolshoi Ballet Academy’s NSLI‑Y scholarship',
    ],
    interests: [
      'Watercolor painting',
      'Cooking',
      'Outdoor activities',
      '11 years of Vaganova style ballet training',
      'Founder of Brentwood School’s first all‑female robotics team',
      'Founder of service club teaching children basic principles of computer science',
    ],
  };

  return (
    <div className="section py-14">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">Resume</h1>
      <p className="text-gray-300 mb-8 max-w-prose">{resume.summary}</p>
      {/* Contact */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <ul className="text-gray-300 space-y-1">
          <li>
            <span className="font-semibold">Location:</span> {resume.location}
          </li>
          <li>
            <span className="font-semibold">Phone:</span> {resume.phone}
          </li>
          <li>
            <span className="font-semibold">Email:</span>{' '}
            <a href={`mailto:${resume.email}`} className="text-brand-pink underline">
              {resume.email}
            </a>
          </li>
          <li>
            <span className="font-semibold">LinkedIn:</span>{' '}
            <a href={resume.linkedin} className="text-brand-pink underline" target="_blank">
              {resume.linkedin}
            </a>
          </li>
        </ul>
      </div>
      {/* Experience */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>
        {resume.experience.map((exp, index) => (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold">
              {exp.role} — {exp.company}
            </h3>
            <p className="text-gray-400 text-sm italic">
              {exp.location} • {exp.time}
            </p>
            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
              {exp.bullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* Education */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Education</h2>
        {resume.education.map((edu, index) => (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-400 text-sm italic">
              {edu.school}, {edu.location} — {edu.time}
            </p>
            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
              {edu.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* Awards & Interests */}
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Awards & Honors</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            {resume.awards.map((award, index) => (
              <li key={index}>{award}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-2">Interests & Extracurriculars</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            {resume.interests.map((interest, index) => (
              <li key={index}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}