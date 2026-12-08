import Link from "next/link";

export const metadata = {
  title: "Admissions | GloLink International School Phnom Penh",
  description:
    "Discover how to apply to GloLink International School Phnom Penh. Learn about our admission process, arrange a school visit, and contact our admissions team.",
  alternates: {
    canonical: "https://gispp.edu.kh/admissions",
  },
  openGraph: {
    title: "Admissions | GloLink International School Phnom Penh",
    description:
      "Take the first step toward your child's educational journey at GloLink International School Phnom Penh.",
    url: "https://gispp.edu.kh/admissions",
    type: "website",
  },
};

const steps = [
  {
    number: "01",
    title: "Make an Inquiry",
    description:
      "Contact our school to express your interest and learn more about the admission process.",
  },
  {
    number: "02",
    title: "Arrange a School Visit",
    description:
      "Visit our campus, explore our learning environment, and meet our school team.",
  },
  {
    number: "03",
    title: "Discuss Your Child's Needs",
    description:
      "Talk with our team about your child's educational background and suitable learning pathway.",
  },
  {
    number: "04",
    title: "Receive Admission Guidance",
    description:
      "Our team will explain the next steps, required documents, and enrollment process.",
  },
];

const faqs = [
  {
    question: "How can I apply for admission?",
    answer:
      "Please contact our school first. Our admissions team will guide you through the application and enrollment process.",
  },
  {
    question: "Can parents arrange a school visit?",
    answer:
      "Yes. Families are welcome to contact our school to arrange a visit and learn more about our campus and learning environment.",
  },
  {
    question: "How can I inquire about tuition fees?",
    answer:
      "Please contact our school directly for information about tuition fees, registration fees, and other school charges.",
  },
  {
    question: "What documents are required for admission?",
    answer:
      "Please contact our admissions team for guidance on the documents required for your child's application.",
  },
  {
    question: "Can students transfer from another school?",
    answer:
      "Please contact our school to discuss your child's previous education and available placement options.",
  },
];

export default function AdmissionsPage() {
  return (
    <main className="bg-white text-[#153d65]">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#eaf3fb] px-5 py-16 text-center sm:px-6 sm:py-20 md:py-28">
        {/* BACKGROUND EFFECTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="academic-float absolute -left-20 top-10 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl"></div>

          <div className="academic-float-delayed absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#d9a3b8]/30 blur-3xl"></div>

          <div className="academic-float absolute bottom-0 left-1/2 h-48 w-48 rounded-full bg-white/80 blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* TOP LABEL */}
          <div className="academic-fade-up mb-5 flex items-center justify-center gap-3 sm:mb-6 sm:gap-4">
            <span className="academic-line h-[2px] w-9 bg-[#9b174c] sm:w-12"></span>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b174c] sm:text-sm">
              Admissions
            </p>

            <span className="academic-line h-[2px] w-9 bg-[#9b174c] sm:w-12"></span>
          </div>

          {/* MAIN HEADING */}
          <h1 className="academic-fade-up text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
            Begin Your Journey at{" "}
            <span className="text-[#9b174c]">GloLink</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="academic-fade-up-delay mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-700 sm:mt-7 sm:leading-8 md:text-lg">
            Discover an education that nurtures academic excellence, builds
            strong character, and inspires students to grow in knowledge, faith,
            and purpose.
          </p>

          {/* BUTTONS */}
          <div className="academic-fade-up-delay mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <Link
              href="/contact"
              className="group inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-[#153d65] px-6 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#9b174c] hover:shadow-xl sm:w-auto sm:px-8 sm:py-4"
            >
              Contact Us About Admission
              <span className="inline-block text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            <a
              href="#admission-process"
              className="inline-flex w-full max-w-sm items-center justify-center rounded-full border border-[#153d65]/30 bg-white/70 px-6 py-3.5 font-semibold text-[#153d65] transition hover:bg-white sm:w-auto sm:px-8 sm:py-4"
            >
              How to Apply
            </a>
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section
        id="admission-process"
        className="scroll-mt-24 px-6 py-16 md:px-12 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#9b174c]">
              Your Next Steps
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              How to Apply
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Starting your child's educational journey at GloLink is simple.
              Our admissions team is ready to guide your family through every
              step, from your first inquiry to enrollment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#d8e8f7] hover:shadow-xl"
              >
                <p className="text-3xl font-bold text-[#9b174c]/70">
                  {step.number}
                </p>

                <div className="my-5 h-1 w-12 rounded-full bg-[#9b174c]"></div>

                <h3 className="text-xl font-bold">{step.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOOL VISIT AND FEES */}
      <section className="bg-[#f7fafd] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          {/* SCHOOL VISIT */}
          <div className="rounded-3xl bg-[#153d65] p-8 text-white shadow-lg md:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#f0b5cc]">
              Come and Meet Us
            </p>

            <h2 className="mt-3 text-3xl font-bold">Arrange a School Visit</h2>

            <p className="mt-5 leading-8 text-white/85">
              We would be happy to welcome your family to our campus. Contact
              our team to arrange a visit and discover the GloLink learning
              environment.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3 font-semibold text-[#153d65] transition hover:bg-[#f0b5cc]"
            >
              Arrange a Visit →
            </Link>
          </div>

          {/* TUITION FEES */}
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#9b174c]">
              Tuition Information
            </p>

            <h2 className="mt-3 text-3xl font-bold">Learn About Our Fees</h2>

            <p className="mt-5 leading-8 text-slate-600">
              For information about tuition fees, registration fees, and other
              school charges, please contact our admissions team directly.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#153d65] px-7 py-3 font-semibold text-white transition hover:bg-[#9b174c]"
            >
              Contact Our School →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#9b174c]">
              Helpful Information
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#153d65]">
                  <span>{faq.question}</span>

                  <span className="text-2xl text-[#9b174c] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#eaf3fb] px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#9b174c]">
            We Look Forward to Meeting You
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Your Child's Journey Starts Here
          </h2>

          <p className="mt-5 leading-8 text-slate-700">
            Get in touch with GloLink International School Phnom Penh. Our team
            will be glad to help your family learn more about joining our school
            community.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#153d65] px-8 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#9b174c] hover:shadow-lg"
          >
            Contact Us Today →
          </Link>
        </div>
      </section>
    </main>
  );
}
