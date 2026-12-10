import { useState } from 'react'
import { api } from '../api.js'

const SAMPLE_JOB_1 = `Bitdefender is a cybersecurity leader delivering best-in-class threat prevention, detection, and response solutions worldwide. Guardian over millions of consumer, enterprise, and government environments, Bitdefender is one of the industry’s most trusted experts for eliminating threats, protecting privacy, digital identity and data, and enabling cyber resilience. With deep investments in research and development, Bitdefender Labs discovers hundreds of new threats each minute and validates billions of threat queries daily. The company has pioneered breakthrough innovations in antimalware, IoT security, behavioral analytics, and artificial intelligence and its technology is licensed by more than 180 of the world’s most recognized technology brands. Founded in 2001, Bitdefender has customers in 170+ countries with offices around the world. For more information, visit https://www.bitdefender.com
About The Role
For over two decades, Bitdefender has been protecting millions of users worldwide. A large part of that reach comes through our partners, who ship Bitdefender security under their own brand.
The Rebranding Team, part of the Partner Apps Stream, turns our mobile applications into those partner-branded products: different identities, different feature sets, different markets — the same protection underneath.
The word “rebranding” undersells the engineering. Different partner configurations bring different challenges: understanding why a feature behaves differently, identifying the cause and finding a solution that works across the affected products. Much of this job is investigation — analyzing logs, reproducing edge cases and tracing issues across codebases and teams. If you enjoy figuring out why something happens and working with others to solve it, you’ll like it here.
What You’ll Do
Build and adapt features in our Android and iOS applications to meet partner-specific branding, feature and compliance requirements
Investigate issues by reproducing behavior, analyzing logs, testing hypotheses and working with colleagues across codebases and teams
Implement fixes and improvements with attention to their impact on other partner configurations
Contribute to shared code, configuration and build tooling that allows us to deliver and maintain multiple partner-branded products
Participate in the delivery process, from clarifying requirements and implementation to code review, testing and app store submission
Work closely with developers, QA, product, design and backend colleagues, as well as the people who manage partner relationships
Help automate repetitive tasks and improve how we configure, validate, build and release applications
Explore technical alternatives and propose improvements — questions and ideas are welcome at every experience level
The team
Small, tight-knit and genuinely helpful — the kind of team where asking a question is normal and nobody lets you stay stuck. We work in a dynamic environment, with varied partner requirements and frequent releases. You’ll move between implementation, investigation and delivery, learning how different parts of our products fit together.
You’ll have ongoing support and guidance from more experienced colleagues. Asking questions, discussing findings and working through unfamiliar problems together are part of how we work. We expect knowledge and autonomy to develop progressively.
What We’re Looking For
1+ years of experience developing mobile applications on Android or iOS
Working knowledge of Kotlin or Java for Android, or Swift for iOS
Understanding of mobile application fundamentals: lifecycle, networking, storage and permissions
A structured approach to problem-solving: gathering information, reproducing issues, checking assumptions and explaining what you’ve found
Familiarity with Git, pull requests and code reviews
Ability to read requirements, ask questions when something is unclear and follow through on agreed tasks
An active interest in mobile security — permission models, secure storage, certificate handling
Willingness to learn the other mobile platform and work across both over time
Clear communication, a collaborative approach and readiness to ask for help when needed
Conversational English, written and spoken
Nice to have
Flutter or another cross-platform framework
Experience with both mobile platforms (Android and iOS)
Bachelor’s degree in Computer Science, or equivalent practical experience
Understanding of REST / JSON API integration
Hands-on experience with security-related implementation: certificate pinning, secure storage, obfuscation
Experience with automated testing, CI/CD pipelines or app store submission
Experience using AI assistants for debugging, log analysis or test generation
Any exposure to white-label, multi-tenant or configuration-driven products
You don’t need to check every box. A solid foundation in one mobile platform, curiosity and a willingness to learn are a good starting point.
What We Offer
Hybrid work
Private medical insurance
Ongoing technical support and guidance from experienced colleagues
Hands-on work with new and emerging technologies
AI tooling available in your day-to-day work
Real impact on cybersecurity — the code you write protects millions of people
Broad exposure to product development, from configuration and implementation to investigation and release
Opportunities to learn, explore ideas and contribute improvements to our products and ways of working`

const SAMPLE_JOB_2 = `Junior Java Developer - Hybrid (Bucharest)
Capgemini is looking for a motivated Junior Java Developer (0-1 years experience).
Requirements: Java 17, Spring Boot, Git, SQL, English (B2).
Responsibilities: Develop and maintain microservices, write unit tests, participate in Agile ceremonies.
Full-time contract.`

const SAMPLE_JOB_3 = `Senior Backend Engineer | Remote | 4500 - 5500 EUR net
TechFlow SRL seeks a Senior Engineer with 5+ years of experience in Java, Spring MVC, Hibernate, JPA, and PostgreSQL.
German (C1) and English (B2) required. Full-time, 100% remote.`

const SAMPLE_JOB_4 = `Our Software Development Engineers (SDEs) use modern technology to solve complex problems while seeing their work's impact first-hand. The challenges SDEs solve at Amazon are meaningful and influence millions of customers, sellers, and products globally. We seek individuals passionate about creating new products, features, and services while managing ambiguity in an environment where development cycles are measured in weeks, not years.
At Amazon, we believe in ownership at every level. As an SDE-I, you'll own the entire lifecycle of your code - from design through deployment and ongoing operations. This ownership mindset, combined with our commitment to operational excellence, ensures we deliver the highest quality solutions for our customers.
We're looking for curious minds who think big and want to define tomorrow's technology. At Amazon, you'll grow into the high-impact engineer you know you can be, supported by a culture of learning and mentorship. Every day brings exciting new challenges and opportunities for personal growth.
The annual gross base salary for this role in Romania is RON 176,400. Base salary is one part of the total compensation package, which also includes a sign-on bonus and equity.

Key job responsibilities
 Collaborate and communicate effectively with experienced cross-disciplinary Amazonians to design, build, and operate innovative products and services that delight our customers, while participating in technical discussions to drive solutions forward.
 Break down complex, ambiguous problems into well-defined, solvable components before implementation.
 Contribute to the design and development of scalable, reliable services, with distributed-systems scope varying by team.
 Conduct code reviews as a core engineering practice, providing constructive feedback and validating correctness.
 Contribute to clear and accurate technical documentation.
 Use GenAI and AI-powered tools to enhance development productivity, and critically validate, verify, and integrate AI-generated code, exercising sound judgement about when to trust AI output.
 Write clean, maintainable code following best practices and design patterns.
 Work in an agile environment practicing CI/CD principles while participating in operational responsibilities including on-call duties.
 Demonstrate operational excellence through monitoring, troubleshooting, and resolving production issues.

Basic Qualifications
 Experience using AI-assisted development tools in academic or professional settings
 Experience with at least one general-purpose programming language such as Java, Python, C++, C#, Go, Rust, or TypeScript
 Experience with data structure implementation, basic algorithm development, and/or object-oriented design principles
 Currently has, or is in the process of obtaining, a Bachelor's degree or above in Computer Science, Computer Engineering, Data Science, Information Systems, or related STEM fields

Preferred Qualifications
 Experience from previous technical internship(s) or demonstrated project experience
 Experience with one or more of the following: Cloud platforms (preferably AWS), Database systems (SQL and NoSQL), Contributing to open-source projects, Version control systems, Debugging and troubleshooting complex systems
 Demonstrated ability to learn and adapt to new technologies quickly
 Demonstrated ownership and initiative in seeing work through from design to operation
 Basic understanding of software development lifecycle (SDLC)
 Strong problem decomposition, problem-solving, and analytical skills
 Excellent written and verbal communication skills

Amazon is an equal opportunities employer. We believe passionately that employing a diverse workforce is central to our success. We make recruiting decisions based on your experience and skills. We value your passion to discover, invent, simplify and build. Protecting your privacy and the security of your data is a longstanding top priority for Amazon. Please consult our Privacy Notice (https://www.amazon.jobs/en/privacy_page) to know more about how we collect, use and transfer the personal data of our candidates.

Our inclusive culture empowers Amazonians to deliver the best results for our customers. If you have a disability and need a workplace accommodation or adjustment during the application and hiring process, including support for the interview or onboarding process, please visit https://amazon.jobs/content/en/how-we-hire/accommodations for more information. If the country/region you’re applying in isn’t listed, please contact your Recruiting Partner.

Company - Amazon Development Center (Romania) S.R.L.`

const SAMPLE_JOB_5 = `We are looking for an Identity & Access Management Developer to join our Professional Services team. You will work on developing identity integrations, automating processes, implementing authentication and authorization solutions, and supporting customers in securing their applications and infrastructure.
Role:
Develop and maintain internal tools, scripts, and automation solutions for identity management.
Design, build, and maintain SCIM-based provisioning integrations between enterprise applications and identity platforms.
Implement and customize authentication and authorization integrations within customer applications.
Review application code and configurations to identify identity-related security risks and recommend improvements.
Work with identity protocols such as OAuth 2.0, OpenID Connect (OIDC), SAML 2.0, and SCIM.
Collaborate with customers and technical teams throughout implementation, testing, troubleshooting, and deployment.
Create technical documentation and reusable development components.
Required skills & experience:
Hands-on experience in Identity & Access Management (IAM), authentication, authorization, SSO, and MFA.
Good understanding of OAuth 2.0, OpenID Connect, SAML 2.0, and SCIM 2.0.
Programming skills in JavaScript/Node.js, Java, and Python.
Experience developing and integrating REST APIs and working with JSON.
Understanding of application security principles, token validation, and access control.
Experience with Git, code reviews, debugging, and software testing.
Analytical, communication, and problem-solving skills.
Previous experience in a customer-facing or consulting environment is an advantage.
Requirements:
Advanced English level (C1+) is required – you will be working with international teams and customers.
Previous customer-facing technical experience is a strong advantage.
Availability to work night shifts.`

const SAMPLE_JOB_6 = `About The Role
We are looking for a motivated Middle Full Stack Engineer to help maintain and support our BI Connectors for Jira Data Center – a mature, multi-product Atlassian app that exports Jira data into leading BI platforms (Power BI, Tableau, BigQuery, Databases, and OData-based tools).
This is a core reliability and engineering role on a highly successful product with a massive, active user base. Your work is the backbone of the product, ensuring rock-solid stability, compatibility, and security for the teams that rely on it daily. Your time will be spent doing deep-dive investigations to solve complex customer challenges, engineering seamless compatibility with new Jira Data Center and database releases, modernizing dependencies to bulletproof security, and shipping targeted, high-impact improvements.
This is a high-ownership, high-impact position. As you master the architecture, you will become the definitive technical authority when the trickiest, highest-stakes integration problems arise. We care deeply about engineering actual solutions to root causes, not just burning through a queue of tickets. We are looking for a developer who thrives on deciphering complex, real-world codebases, possesses the discipline to build things the right way, and takes immense professional pride in software that simply never goes down.
What You’ll Do
Investigate and troubleshoot customer and support issues end-to-end – reproduce, find the root cause, and ship reliable fixes in a timely manner
Maintain and stabilize the existing codebase, keeping it compatible across multiple Jira Data Center versions and database vendors
Keep the product current and secure – upgrade dependencies, address CVEs, and adapt to new Jira and database releases
Support customers migrating between environments, including Data Center → Cloud paths
Make targeted improvements and enhancements
Write and maintain unit and integration tests to protect against regressions
Participate in peer code reviews, upholding coding standards and best practices (our code is also gated by automated quality and security checks)
Work with our GitHub-based CI/CD pipelines (GitHub Actions) – keeping builds green, and running and releasing the product through the automated pipeline
Work closely with support, QA, PMs, and other stakeholders, and build durable, shareable knowledge of the product and its BI integrations
Tech Stack
Back-end: Java 8, Spring (via the Atlassian Plugin SDK / Spring Scanner), Maven, REST APIs, SQL across multiple relational databases (PostgreSQL, MySQL, Oracle, MS SQL Server)
Front-end: TypeScript, React, Redux / Redux Toolkit, Vite, Jest & React Testing Library
Platform & tooling: Atlassian Jira Data Center (P2 plugin), Git & GitHub, GitHub Actions (CI/CD), automated code-quality and security checks
Who You Are
3+ years of relevant full-stack work experience
Solid back-end experience with Java and the Spring ecosystem (dependency injection, REST controllers); comfortable reading and safely changing an existing framework-based codebase rather than only greenfield work
Good command of relational databases and SQL, with the judgment to debug data correctness and query-performance issues (bonus across more than one vendor – PostgreSQL, MySQL, Oracle, MS SQL Server)
Practical experience maintaining production UIs with React (hooks, component composition) and TypeScript in a typed codebase
Familiarity with state management (Redux / Redux Toolkit, MobX, or comparable) and a modern front-end build tool (Vite or Webpack)
Good understanding of OOP, common design patterns, and automated testing
Highly analytical, with a genuine passion for debugging – reproducing hard-to-repeat issues and chasing them to their real root cause is a core part of this role
A sense of ownership – able to work with autonomy, comfortable picking up unfamiliar areas and support tickets and driving them to resolution
Good communication skills in English (B2+ / upper-intermediate or higher) – you’ll work with international colleagues and support/customer requests, in writing and in meetings
Nice to Have
Experience developing or maintaining Atlassian Data Center apps (P2 plugins, Atlassian Plugin SDK, Spring Scanner, Marketplace) – or a strong willingness to learn the platform
Experience supporting a customer-facing product and working directly with support/customer requests
Familiarity with BI/analytics tooling or the OData protocol
Experience with performance profiling and optimization on large datasets
Awareness of secure coding practices (input validation, injection, SSRF, dependency CVEs)
Awareness of Atlassian Cloud and Cloud-migration paths (e.g., JCMA) for Data Center apps
Why Join Tempo?
Impact: Work on meaningful products that empower enterprise users and improve productivity.
Innovation: Be part of a culture that values creativity and innovation, with opportunities to make a real impact.
Collaboration: Join a supportive, collaborative team that values openness, communication, and a continuous learning environment.
Growth: Opportunities for professional development, including conferences, courses, and mentorship.
What’s In It For You (Org-wide)
Remote First work environment
Unlimited vacation in most of our locations!!
Great benefits including health, dental, vision and savings plan.
Perks such as training reimbursement, WFH reimbursement, and more.
Diverse and dynamic teams with challenging and exciting work.
An opportunity to have a real impact on our business.
A great range of social activities (both in person and virtual).
Optional in person meet-ups and the ability to travel to our international offices
Employee referral program
And so much more!`

const SAMPLE_JOB_7 = `We are looking for existing software engineers and developers to help advance AI development. As a member of DataAnnotation's Software Engineering team, you'll be part of a growing community of over 100,000 professionals, including front-end, back-end, full-stack, machine learning, DevOps, and other software engineers who are driving real-world impact in AI development.
Our platform offers an engaging blend of flexibility and challenge. You'll work closely with state-of-the-art AI models on programming tasks such as creating and solving complex coding problems, building applications with rich functionality, debugging and improving code, and synthesizing insights through data analysis and visualization. Your work directly contributes to refining intelligent systems that learn, adapt, and evolve.
Some contributors fit this work alongside a full-time role, while others make it their primary focus, choosing projects and schedules that align with their availability and goals.
To get started, you'll create an account and complete a short assessment, which serves as our version of an interview. If you pass the assessment, you'll receive an email confirmation and gain access to paid projects through our platform.
Advantages Of Contracting With Us
Choose which projects you want to work on and when.
Work with state-of-the-art and unreleased AI coding agents.
Work on your own schedule, using your own computer, from the comfort of your home.
Projects are paid hourly starting at $50-$100+/hr, with higher rates available for certain projects.
Responsibilities
Create and work with coding environments, unit tests, and verifiers.
Design and solve diverse coding problems used to train AI systems.
Write clear, high-quality code and technical explanations.
Evaluate model trajectories for accuracy, performance, readability, and best practices.
Identify bugs, edge cases, and opportunities for improvement in AI-generated solutions.
Provide structured feedback that helps improve the next generation of AI models.
Qualifications
Fluency in English (native or bilingual level).
Proficiency in at least one modern programming language, such as Python, JavaScript, TypeScript, Java, C, C#, C++, Go, Kotlin, Swift, or React.
Strong software engineering fundamentals, including problem-solving, debugging, and code review.
Excellent written communication skills.
A bachelor's degree (completed or in progress).
Previous experience as a Software Engineer, Software Developer, Programmer, Full-Stack Engineer, Front-End Engineer, Back-End Engineer, or similar technical role is preferred.
`

const SAMPLE_JOB_8 = `Our Technology team builds the systems and experiences that keep Revolut moving. From the infrastructure behind our innovative app to the features used by millions of people around the world, they bring sharp thinking, speed, and a focus on meaningful impact to everything they do.
We’re looking for a Mid/Senior Backend Engineer to join a team that keeps frameworks lean and focuses on what matters: clean, maintainable code, shipped fast with TDD, DDD, and continuous integration and delivery.
Our stack includes Java 17/21, GCP, Kubernetes, Grafana, Prometheus, NewRelic, PostgreSQL, Redis, Spock, jOOQ, and Flyway.
Up to shape what's next in finance? Let's get in touch.
What You’ll Be Doing
Building mobile APIs
Developing microservices to evolve our architecture
Perfecting systems that our business depends on, like risk management, fraud detection, and payment processing
Focusing on greenfield development and improvement of existing systems
What You'll Need
Fluency with Java
4+ years of experience in backend development
A bachelor's degree in computer science, maths, physics, or similar field
To be a quick learner with an ambitious attitude and results-driven personality
The ability to work well as part of a team in a fast-paced environment
Excellent communication and organisational skills
Fluency in English
Nice to have
Proficiency with Kotlin or Scala
A background in finance
Experience in a startup or scale-up
Experience in a product-focused environment`

const SAMPLE_JOB_9 = `Atos Group is a global leader in digital transformation with c. 54,000 employees and annual revenue of c. €7.2 billion (at the go-forward perimeter), operating in 54 countries under two brands - Atos for services and Eviden for products and systems. European number one in cybersecurity and a leader in cloud, Atos Group is committed to a secure and decarbonized future and provides tailored AI-powered, end-to-end solutions for all industries. Atos Group is listed on Euronext Paris.About EvidenEviden is the Atos Group brand focused on cybersecurity products, mission-critical systems and vision AI. A trusted partner to public and private sector organizations, Eviden deploys advanced analytics capabilities and helps ensure the robustness, continuity and resilience of its customers’ operations. Leveraging more than 2,200 experts and 720 patents, Eviden helps protect people, data and critical infrastructures worldwide, at the convergence of intelligence, sovereignty and trust.Key Skills For The Role
Proven experience in Java EE, Spring, Servlets, Web Services (REST, SOAP), JPA, Hibernate;
Experience with client-server based technologies and SW architecture practices;
Good understanding of various Databases, UI frameworks, deployment environments;
Experience with version control (GIT) and application servers (Tomcat, Jetty);
Practitioner of Unit Testing (JUnit, Mockito), Continuous Integration, Build Automation, and Agile
Methodologies;
Knowledge about Agile Scrum/Kanban principles;
Experienced with Angular;
English at a very good level; German is a plus.
Daily Responsibilities
Technical ownership of dedicated modules/streams inside the project;
Design and implement new features;
Implementation of standard methodologies, SOLID principles;
Refactor and improve the existing code base
Participate in code reviews and coaching and mentoring of less experienced team members;
Work close with the QA-Team for implementing features/bug fixes;
Contribution to the SW development community within the company;
To promote out-of-the-box thinking and ideas.
What We OfferWe are a company that supports employee happiness as well as company growth. Atos offers not only a highreaching and exciting workplace but also a rewarding work experience, with competitive pay and benefitspackages
Training and certifications Ongoing In-depth training with current and emerging products and technologies;
Flexible benefits Medical program, Sports benefits, Lunch vouchers, Laptop;
Compensation Competitive salary package
Here at Atos, diversity and inclusion are embedded in our DNA. Read more about our commitment to a fair work environment for all.Atos is a recognized leader in its industry across Environment, Social and Governance (ESG) criteria. Find out more on our CSR commitment.`

const SAMPLE_JOB_10 = `For one of our clients, we are looking for an experienced Software Developer with strong Delphi knowledge and Java 17 skills to join a team responsible for the development and modernization of applications in the area of Dienstreisemanagement (Business Travel Management).
The position is part of the broader EMS – Employer and Employee Services organization, which develops applications and services for employers and employees, with a strong focus on HR-related processes.
What You’ll Be Doing
Develop, maintain and enhance existing applications written in Delphi
Contribute to the modernization and migration of legacy functionality towards Java 17
Analyze existing legacy code and business logic
Design and implement new application features
Support the replacement of the legacy application
Participate in implementation and integration projects
Collaborate closely with developers, architects, product owners and business stakeholders
Troubleshoot and resolve technical issues in existing applications
Ensure code quality, maintainability and technical documentation
Contribute to technical discussions regarding the future application architecture
What We’re Looking For
Bachelor's degree in computer science, Information Systems, or related field
At least 4y+ of experience in working with Java 17
Strong professional experience with Delphi
Ability to understand and work with existing / legacy application architectures
Experience in software development, maintenance and application modernization
German language skills – required for communication within the project and team
Nice To Have
Experience with migration or modernization of legacy applications
Experience working in enterprise application environments
Knowledge of HR, payroll, travel management or related business processes
Experience with application integration and APIs
Familiarity with modern Java frameworks and development practices
`

export default function JobExtractorPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)

    try {
      const data = await api.extractJob(text)
      setResult(data)
    } catch (err) {
      setError(err.message || 'A apărut o eroare la extragerea datelor.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Scaner Anunțuri de Angajare</h1>
      <p>
        Introdu mai jos un anunt de angajare pentru a genera un rezumat cu informatiile principale.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <textarea
            rows={8}
            style={{ width: '100%', padding: '0.6rem' }}
            placeholder="Pune aici anuntul de angajare (minim 20 de caractere)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Se extrag datele...' : 'Extrage datele'}
          </button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_1); setError('') }}>1</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_2); setError('') }}>2</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_3); setError('') }}>3</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_4); setError('') }}>4</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_5); setError('') }}>5</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_6); setError('') }}>6</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_7); setError('') }}>7</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_8); setError('') }}>8</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_9); setError('') }}>9</button>
          <button type="button" disabled={loading} onClick={() => { setText(SAMPLE_JOB_10); setError('') }}>10</button>
        </div>
      </form>

      {error && (
        <div style={{ padding: '0.75rem', border: '1px solid #c0392b', marginBottom: '1rem' }}>
          <strong>Eroare:</strong> {error}
        </div>
      )}

      {result && (
        <div>
          <h2>Rezultat structurat</h2>
          <ul>
            <li><strong>Functie:</strong> {result.rol ?? 'Nespecificat'}</li>
            <li>
              <strong>Limbi straine:</strong>{' '}
              {result.limbi_straine?.length ? result.limbi_straine.join(', ') : 'Nicio limba menționata'}
            </li>

            <li>
              <strong>Experiență (ani):</strong>{' '}
              {result.experienta_ani !== null && result.experienta_ani !== undefined
                ? result.experienta_ani
                : 'Nespecificată'}
            </li>

            <li>
              <strong>Tehnologii si metodologii:</strong>
              {result.tehnologii?.length ? (
                <ul style={{ marginTop: '0.25rem' }}>
                  {result.tehnologii.map((tech, idx) => (
                    <li key={idx}>{tech}</li>
                  ))}
                </ul>
              ) : (
                ' Nicio tehnologie menționată'
              )}
            </li>

            <li>
              <strong>Responsabilități:</strong>
              {result.responsabilitati?.length ? (
                <ul style={{ marginTop: '0.25rem' }}>
                  {result.responsabilitati.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                ' Nespecificate'
              )}
            </li>

            <li style={{ marginTop: '0.75rem' }}><strong>Mod lucru:</strong> {result.mod_lucru}</li>
            <li><strong>Tip program:</strong> {result.tip_program}</li>

            <li style={{ marginTop: '0.75rem' }}><strong>Companie:</strong> {result.companie ?? 'Nespecificată'}</li>
            <li><strong>Salariu menționat:</strong> {result.salariu_mentionat ? 'Da' : 'Nu'}</li>
          </ul>
        </div>
      )}
    </div>
  )
}
