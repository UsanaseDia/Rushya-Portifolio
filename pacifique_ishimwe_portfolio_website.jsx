import React from "react";

// Single-file React component (export default) for a clean portfolio website.
// Uses Tailwind CSS classes for styling. Drop into a React app that has Tailwind configured.

export default function PacifiquePortfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-4xl mx-auto p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex-shrink-0">
          <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-semibold text-gray-600">PI</div>
        </div>
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl font-bold">Pacifique Rushya Ishimwe</h1>
          <p className="text-sm text-gray-600 mt-1">Administrative Assistant • Front-desk Specialist • Multilingual (EN / FR / RW)</p>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
            <a href="mailto:paccyjordan475@gmail.com" className="underline">paccyjordan475@gmail.com</a>
            <span>•</span>
            <a href="tel:+250780487455" className="underline">+250 780 487 455</a>
            <span>•</span>
            <span>Kigali, Rwanda</span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <button onClick={() => window.print()} className="px-4 py-2 bg-sky-600 text-white rounded-lg shadow">Print / Download CV</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Summary, Skills, Contact */}
        <section className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="text-xl font-semibold mb-2">Professional Summary</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Highly organized and detail-driven Administrative Assistant with over 4 years of experience in front desk operations, records management, and
              customer service. Adept at handling multi-line phone systems, scheduling appointments, and managing confidential records. Fluent in English,
              French, and Kinyarwanda. Committed to supporting students, parents, and staff through efficient and professional administrative services.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <h3 className="text-lg font-semibold mb-3">Skills</h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-gray-700">
              <li>Office Administration & Scheduling</li>
              <li>Records & File Management</li>
              <li>Microsoft Office (Word, Excel, Outlook, PowerPoint)</li>
              <li>Calendar & Meeting Coordination</li>
              <li>Customer Service & Communication</li>
              <li>Data Entry & Documentation</li>
              <li>Multilingual Communication (EN / FR / RW)</li>
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <h3 className="text-lg font-semibold mb-3">Education</h3>
            <div className="text-sm text-gray-700">
              <div className="font-medium">Bachelor's in Marketing</div>
              <div>University of Kigali | 2022 – 2025 (Expected)</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <h3 className="text-lg font-semibold mb-3">References</h3>
            <div className="text-sm text-gray-700 space-y-2">
              <div>
                <div className="font-medium">SHEMA Eric — Sales Manager, TECNO</div>
                <div className="text-xs">+250 788 898 487 | qualityphone43@gmail.com</div>
              </div>
              <div>
                <div className="font-medium">BUGINGO Sonia — Pathologist, Clarity Eye Institute, Ontario</div>
                <div className="text-xs">+1 437 602 2609 | umutonijoseline@gmail.com</div>
              </div>
            </div>
          </div>
        </section>

        {/* Right column: Experience and Portfolio */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold mb-4">Professional Experience</h2>

            <div className="mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Administrative Assistant</div>
                  <div className="text-sm text-gray-600">Polyclinique De L’Etoile — Kigali | 2023 – Present</div>
                </div>
              </div>
              <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                <li>Coordinated daily front office operations, reception, and visitor inquiries.</li>
                <li>Scheduled and maintained appointments using electronic health record systems.</li>
                <li>Prepared and maintained confidential files and reports in line with data protection.</li>
                <li>Drafted memos, scheduled meetings, and updated departmental calendars.</li>
                <li>Managed telephone communications and directed inquiries professionally.</li>
              </ul>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Administrative & Marketing Assistant</div>
                  <div className="text-sm text-gray-600">Mango Telecom 4G | 2021 – 2023</div>
                </div>
              </div>
              <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                <li>Maintained company records and performed accurate data entry.</li>
                <li>Organized internal meetings, drafted agendas, and followed-up on action items.</li>
                <li>Supported external communications, customer follow-up, and social media scheduling.</li>
                <li>Coordinated logistics for promotional events and prepared materials.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Sales & Customer Service Representative</div>
                  <div className="text-sm text-gray-600">TECNO Mobile | 2019 – 2021</div>
                </div>
              </div>
              <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                <li>Delivered front-line service, handled inquiries, and processed transactions.</li>
                <li>Trained new staff on customer service standards and POS systems.</li>
                <li>Tracked inventory and prepared weekly sales reports.</li>
                <li>Used CRM systems to document client interactions and follow up on leads.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold mb-4">Selected Portfolio / Projects</h2>
            <p className="text-sm text-gray-700 mb-4">Below are examples of work areas and projects drawn from roles listed above. These are ready to be replaced with attachments, images, or real case files you may want to showcase.</p>

            <div className="grid md:grid-cols-2 gap-4">
              <article className="p-4 border rounded-lg">
                <img src="https://via.placeholder.com/600x300?text=Clinic+Front+Desk" alt="Clinic workflow" className="w-full rounded-md mb-3" />
                <h3 className="font-semibold">Clinic Front Desk Workflow Optimization</h3>
                <p className="text-sm text-gray-700 mt-2">Redesigned front-desk procedures to reduce patient wait times and improve appointment flow using an EHR scheduling tool.</p>
              </article>

              <article className="p-4 border rounded-lg">
                <img src="https://via.placeholder.com/600x300?text=Event+Coordination" alt="Event coordination" className="w-full rounded-md mb-3" />
                <h3 className="font-semibold">Promotional Event Logistics — Mango Telecom</h3>
                <p className="text-sm text-gray-700 mt-2">Coordinated venue booking, materials, and on-site logistics for marketing activations that supported customer acquisition efforts.</p>
              </article>

              <article className="p-4 border rounded-lg">
                <img src="https://via.placeholder.com/600x300?text=Customer+Training" alt="Training" className="w-full rounded-md mb-3" />
                <h3 className="font-semibold">Customer Service Training Program</h3>
                <p className="text-sm text-gray-700 mt-2">Developed onboarding checklists and hands-on training for new sales staff to raise service quality and POS accuracy.</p>
              </article>

              <article className="p-4 border rounded-lg">
                <img src="https://via.placeholder.com/600x300?text=Records+Management" alt="Records management" className="w-full rounded-md mb-3" />
                <h3 className="font-semibold">Records & Confidential Files Management</h3>
                <p className="text-sm text-gray-700 mt-2">Implemented an organized filing system and digital logs to improve retrieval speed and ensure compliance with data protection practices.</p>
              </article>
            </div>

            <div className="mt-4 text-sm text-gray-600">Want to include real project files (images, PDFs, or links)? Replace the placeholder images and texts with your assets or tell me what to add and I will update the page.</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold mb-4">Contact & Call to Action</h2>
            <p className="text-sm text-gray-700 mb-4">Looking for an organized and reliable administrative professional to support your team? Let’s connect.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a className="px-4 py-2 bg-green-600 text-white rounded-lg text-center" href="mailto:paccyjordan475@gmail.com">Email Pacifique</a>
              <a className="px-4 py-2 border rounded-lg text-center" href="tel:+250780487455">Call / WhatsApp</a>
              <a className="px-4 py-2 border rounded-lg text-center" href="#portfolio">View Portfolio</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto p-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Pacifique Rushya Ishimwe — Built with a simple React single-file template.
      </footer>
    </div>
  );
}
