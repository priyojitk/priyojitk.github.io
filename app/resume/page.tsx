export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8 my-10">
      <header className="text-center border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Priyojit Kharibam</h1>
        <p className="text-gray-700 font-medium mt-1">
          Senior Software Engineer
        </p>
        <p className="text-gray-500 mt-2 text-sm flex flex-wrap justify-center gap-2">
          <span>Hyderabad, India</span>
          <span aria-hidden="true">|</span>
          <a
            href="mailto:priyojitkharibam@gmail.com"
            className="text-blue-600 hover:underline"
          >
            priyojitkharibam@gmail.com
          </a>
          <span aria-hidden="true">|</span>
          <a href="tel:+919862096718" className="text-blue-600 hover:underline">
            +91 98620 96718
          </a>
          <span aria-hidden="true">|</span>
          <a
            href="https://www.linkedin.com/in/priyojit/"
            className="text-blue-600 hover:underline"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">|</span>
          <a
            href="https://github.com/priyojitk"
            className="text-blue-600 hover:underline"
          >
            GitHub
          </a>
          <span aria-hidden="true">|</span>
          <a
            href="https://priyojitk.github.io/"
            className="text-blue-600 hover:underline"
          >
            Portfolio
          </a>
        </p>
      </header>

      <section className="mt-6">
        <h2 className="text-xl font-semibold text-gray-800">Summary</h2>
        <p className="text-gray-700 mt-2">
          Senior Software Engineer with 6+ years of experience designing and
          scaling payment microservices for Paysafe in Java and Spring Boot.
          Proven track record in fault-tolerant distributed systems, shared
          integration libraries, and end-to-end delivery of global pay-in and
          withdrawal APIs.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold text-gray-800">Experience</h2>

        <article className="mt-3">
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="font-semibold text-gray-700">
              Senior Platform Engineer, Milestone Technologies
            </h3>
            <p className="text-sm text-gray-500">Aug 2022 – Present</p>
          </div>
          <p className="text-sm text-gray-500">
            Client: Paysafe Group · Hyderabad / Remote
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>
              Delivered Interac integration via Bank of Montreal (BMO) in Java
              and Spring Boot, enabling [X] monthly transactions at [99.9X]%
              availability with idempotent request handling and reconciliation.
            </li>
            <li>
              Led BRE_B integration via Movii for Colombia market in Java and
              Spring Boot, enabling [X] monthly transactions at [99.9X]%
              availability with idempotent request handling and reconciliation.
            </li>
            <li>
              Architected a shared Java and Spring Boot integration library that
              standardized local payment-method onboarding onto a unified pay-in
              and withdrawal flow.
            </li>
            <li>
              Delivered production pay-in and withdrawal integrations for Rapyd,
              Multibanco, MB WAY, BLIK, Payconiq, Mazooma, and SafetyPay,
              processing [X] daily transactions at [X] TPS with idempotent
              request handling.
            </li>
            <li>
              Led migration of fault tolerance across 8 payment microservices
              from Netflix Hystrix to Resilience4j (timeouts and bulkheads),
              reducing timeout-induced failures by [X]% and eliminating
              deprecated runtime dependencies.
            </li>
          </ul>
        </article>

        <article className="mt-4 break-inside-avoid">
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="font-semibold text-gray-700">
              Platform Engineer, Paysafe Group
            </h3>
            <p className="text-sm text-gray-500">Feb 2022 – Aug 2022</p>
          </div>
          <p className="text-sm text-gray-500">Hyderabad / Remote</p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>
              Built a configurable payment-gateway simulator in Java and Spring
              Boot to mock external provider responses and failure modes,
              unblocking [X] engineers from sandbox downtime and accelerating
              integration testing by [X]%.
            </li>
          </ul>
        </article>

        <article className="mt-4 break-inside-avoid">
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="font-semibold text-gray-700">
              Platform Engineer, Arise Global Services
            </h3>
            <p className="text-sm text-gray-500">Aug 2020 – Feb 2022</p>
          </div>
          <p className="text-sm text-gray-500">
            Client: Paysafe Group · Hyderabad / Remote
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>
              Delivered end-to-end Interac e-Transfer pay-in and payout
              integration in Java and Spring Boot for the Canadian market,
              supporting [X] monthly transactions at [99.9X]% availability.
            </li>
          </ul>
        </article>
      </section>

      <section className="mt-6 break-inside-avoid">
        <h2 className="text-xl font-semibold text-gray-800">Education</h2>
        <div className="mt-2 flex flex-wrap justify-between gap-2 break-inside-avoid">
          <div>
            <h3 className="font-semibold text-gray-700">
              M.Tech, Software Engineering
            </h3>
            <p className="text-sm text-gray-500">IIIT Allahabad · CGPA 8.1</p>
          </div>
          <p className="text-sm text-gray-500">Jul 2018 – Jun 2020</p>
        </div>
        <div className="mt-3 flex flex-wrap justify-between gap-2 break-inside-avoid">
          <div>
            <h3 className="font-semibold text-gray-700">
              B.Tech, Computer Science &amp; Engineering
            </h3>
            <p className="text-sm text-gray-500">NIT Manipur · CGPA 7.6</p>
          </div>
          <p className="text-sm text-gray-500">Jan 2013 – Jan 2017</p>
        </div>
      </section>

      <section className="mt-6 break-inside-avoid">
        <h2 className="text-xl font-semibold text-gray-800">Skills</h2>
        <dl className="mt-2 grid grid-cols-[7.5rem_1fr] gap-y-2 text-gray-700">
          <dt className="font-semibold">Languages</dt>
          <dd>Java, TypeScript, SQL</dd>
          <dt className="font-semibold">Frameworks</dt>
          <dd>Spring Boot, React, Next.js</dd>
          <dt className="font-semibold">Data</dt>
          <dd>MySQL, Oracle Database, Cloudflare R2</dd>
          <dt className="font-semibold">Engineering</dt>
          <dd>
            Microservices, REST APIs, Payment APIs (Pay-in &amp; Withdrawal),
            Idempotency &amp; Reconciliation, Fault Tolerance, Resilience4j
          </dd>
        </dl>
      </section>
    </div>
  );
}
