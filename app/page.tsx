export default function WorklanceWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>

            {/* Logo + Brand */}
            <div className="flex items-center gap-4 mb-6">

              <div className="w-16 h-16 bg-white text-slate-900 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg">
                W
              </div>

              <h1 className="text-5xl font-bold leading-tight">
                Worklance
              </h1>

            </div>

            <p className="text-xl mb-6 text-gray-200">
              Connecting Talent With Opportunity
            </p>

            <p className="text-lg text-gray-300 mb-8">
              We help companies hire the right talent and support job seekers
              in finding meaningful career opportunities across CSR, Education,
              Healthcare, NGO, Operations, and Corporate sectors.
            </p>

            <div className="flex gap-4 flex-wrap">

              <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Hire Talent
              </button>

              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-slate-900 transition">
                Find Jobs
              </button>

            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">

            <h2 className="text-2xl font-semibold mb-6">
              Why Choose Worklance?
            </h2>

            <ul className="space-y-4 text-gray-200">
              <li>✔ Recruitment & Staffing Solutions</li>
              <li>✔ CSR & NGO Hiring Support</li>
              <li>✔ Remote & On-Site Talent Acquisition</li>
              <li>✔ Candidate Screening & Coordination</li>
              <li>✔ Fast, Professional & Reliable Hiring</li>
            </ul>

          </div>

        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 bg-gray-50">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            About Worklance
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
            Worklance is a modern staffing and recruitment platform focused on
            connecting organizations with skilled professionals across multiple
            sectors. We believe hiring is not just about filling vacancies —
            it is about building strong teams and meaningful careers.
          </p>

        </div>

      </section>

      {/* Services */}
      <section className="py-20 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold mb-4">
              Our Services
            </h2>

            <p className="text-gray-600 text-lg">
              Recruitment solutions tailored for growing organizations.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Permanent Hiring",
                desc: "End-to-end recruitment support for full-time roles."
              },
              {
                title: "CSR & NGO Hiring",
                desc: "Specialized hiring support for social impact organizations."
              },
              {
                title: "Bulk Hiring",
                desc: "Efficient recruitment support for large-scale hiring."
              },
              {
                title: "Remote Staffing",
                desc: "Flexible hiring solutions for remote work environments."
              },
              {
                title: "Executive Search",
                desc: "Leadership and strategic hiring support."
              },
              {
                title: "HR Support",
                desc: "Recruitment coordination and HR operations support."
              }
            ].map((service, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition"
              >

                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Industries */}
      <section className="py-20 px-6 bg-slate-900 text-white">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold mb-4">
              Industries We Support
            </h2>

            <p className="text-gray-300 text-lg">
              Helping organizations hire across diverse sectors.
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {[
              "CSR & NGO",
              "Education",
              "Healthcare",
              "Operations",
              "Corporate",
              "Development Sector",
              "Administration",
              "Community Projects"
            ].map((industry, index) => (

              <div
                key={index}
                className="bg-white/10 rounded-2xl p-6 text-center text-lg font-medium"
              >
                {industry}
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Jobs */}
      <section className="py-20 px-6 bg-white">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold mb-4">
              Current Openings
            </h2>

            <p className="text-gray-600 text-lg">
              Explore opportunities across multiple sectors.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                role: "CSR Program Manager",
                location: "Delhi / Remote",
                type: "Full Time"
              },
              {
                role: "HR Executive",
                location: "Noida",
                type: "Full Time"
              },
              {
                role: "NGO Project Coordinator",
                location: "Lucknow",
                type: "Hybrid"
              }
            ].map((job, index) => (

              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 shadow-lg"
              >

                <h3 className="text-2xl font-semibold mb-3">
                  {job.role}
                </h3>

                <p className="text-gray-600 mb-2">
                  📍 {job.location}
                </p>

                <p className="text-gray-600 mb-6">
                  💼 {job.type}
                </p>

                <button className="bg-slate-900 text-white px-5 py-3 rounded-2xl font-medium">
                  Apply Now
                </button>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Resume Upload */}
      <section className="py-20 px-6 bg-gray-50">

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-4xl font-bold mb-6 text-center">
            Submit Your Resume
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-2xl p-4"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-2xl p-4"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-2xl p-4"
            />

            <textarea
              placeholder="Tell us about your experience"
              rows={5}
              className="w-full border rounded-2xl p-4"
            />

            <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-semibold">
              Submit Application
            </button>

          </form>

        </div>

      </section>

      {/* Contact */}
      <section className="py-20 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Get In Touch
          </h2>

          <p className="text-lg text-gray-600 mb-10">
            Whether you are hiring talent or looking for opportunities,
            Worklance is here to support you.
          </p>

          <div className="bg-gray-100 rounded-3xl p-10 shadow-lg space-y-4 text-lg">

            <p>
              <strong>Email:</strong> careers.worklance@gmail.com
            </p>

            <p>
              <strong>Phone:</strong> +91-9258842402
            </p>

            <p>
              <strong>Location:</strong> India
            </p>

          </div>

        </div>

      </section>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919258842402"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-2xl"
      >
        WhatsApp
      </a>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-8 text-center text-sm">
        <p>© 2026 Worklance. All Rights Reserved.</p>
      </footer>

    </div>
  );
}