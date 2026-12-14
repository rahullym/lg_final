import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Star,
  Award,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";

const stedSlides = [
  {
    image: "/images/sted-atc-certificate-1432-ekm-26.jpg",
    pdf: "/documents/sted-atc-course-approval-2026-27.pdf",
    title: "Authorised Training Partner",
    caption: "ATC Code 1432/EKM/26 · valid until April 30, 2027",
  },
  {
    image: "/images/sted-course-approval-1432-ekm-26.jpg",
    pdf: "/documents/sted-atc-course-approval-2026-27.pdf",
    title: "Course Approval Certificate",
    caption: "Six approved courses · REGULAR/OFFLINE mode",
  },
  {
    image: "/images/sted-certificate-specimen.jpg",
    pdf: "/documents/sted-certificate-specimen.pdf",
    title: "Sample Student Certificate",
    caption: "IQA AAA accredited · issued by the STED Council Board of Examinations",
  },
];

export default function CertificationContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [stedSlide, setStedSlide] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const nextStedSlide = () => setStedSlide((i) => (i + 1) % stedSlides.length);
  const prevStedSlide = () => setStedSlide((i) => (i - 1 + stedSlides.length) % stedSlides.length);

  const benefits = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: "Govt. of India Recognized",
      desc: "Fully registered under the Ministry of MSME, Ministry of Labour & Employment, and Planning Commission.",
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "Global Validity",
      desc: "Internationally accredited by IAF, EIAC, & UAF. Your credentials act as a global passport for careers abroad.",
    },
    {
      icon: <Star className="w-8 h-8 text-blue-600" />,
      title: "Industry Gold Standard",
      desc: "ISO 9001:2015 certified. A trusted merit-based credential validating high-value competency to top employers.",
    },
  ];

  const faqs = [
    {
      question:
        "How do international accreditations benefit students working abroad?",
      answer:
        "International accreditations provide a globally recognized framework, making qualifications portable. Benefits include global standardization through ISO 9001:2015 and IAF membership, ease of verification via dynamic QR codes, and regional credibility with bodies like EIAC (Gulf) and UAF (US). This ensures your skills are trusted across borders.",
    },
    {
      question:
        "How does the IAF affiliation assist with global job placements?",
      answer:
        "The IAF (International Accreditation Forum) affiliation ensures mutual recognition across member countries, reducing the need for redundant local certifications. It acts as a 'global passport,' validating that your training meets rigorous international quality standards trusted by global employers.",
    },
    {
      question:
        "Can certificates be verified digitally by international employers?",
      answer:
        "Yes. Every certificate features a Unique Identification Number and a Dynamic QR-Code for instant digital authentication. This high-security design, along with holographic features, ensures your credentials are tamper-proof and easily verifiable by international recruiters.",
    },
    {
      question: "What role does the Emirates Accreditation Centre (EIAC) play?",
      answer:
        "The EIAC provides specific regional credibility for the Gulf region. Its logo on STED certificates signals adherence to quality standards recognized in the UAE, facilitating smoother employment processes for students seeking careers in the Middle East.",
    },
    {
      question: "Does STED provide government-backed certificates?",
      answer:
        "Yes. The STED Council is a National Autonomous Body and Resource NGO to the Govt. of India. Its certificates are recognized by the Ministry of MSME and Ministry of Labour & Employment, making them valid for employment exchanges and professional use both in India and internationally.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      {/* Key Benefits Grid */}
      <div className="container mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Info Section */}
      <div id="sted" className="bg-white py-24 border-y border-slate-100 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-3 mb-6 p-3 pr-5 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                <img
                  src="/images/sted-logo.png"
                  alt="STED Council — Approved Center"
                  className="h-14 w-auto object-contain"
                />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-blue-600">Accredited By</div>
                  <div className="text-sm font-bold text-slate-900">STED Council</div>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-heading">
                Why choose a{" "}
                <span className="text-blue-600">STED Certification?</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Designed to bypass traditional academic rigidities, our
                industry-aligned curriculum bridges the skill gap for immediate
                hiring in specialized fields like Logistics and Freight
                Management.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Authorised Training Partner — ATC 1432/EKM/26 (valid until April 30, 2027).",
                  "Recognized by Ministry of MSME & Labour.",
                  "Accredited by IAF, IAS, & USAS (USA).",
                  "Tamper-proof with Dynamic QR Code Security.",
                  "Accepted in 150+ countries via MLA arrangement.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="text-slate-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Approved Courses */}
              <div className="mb-8 p-6 bg-white rounded-2xl border border-slate-200">
                <p className="text-sm font-bold text-slate-500 uppercase mb-3">
                  STED-Approved Courses at Logistics Gurukul
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {[
                    { name: "Prof. Dip. in International Logistics & Freight Mgmt.", meta: "+2 · 1 Year" },
                    { name: "Certificate in Hazardous Goods Logistics", meta: "+2 · 3 Months" },
                    { name: "Certificate in Air Cargo Management", meta: "+2 · 3 Months" },
                    { name: "Certificate in Shipping Documentation", meta: "+2 · 3 Months" },
                    { name: "Certificate in Export & Import Management", meta: "+2 · 3 Months" },
                    { name: "Certificate in Procurement & Inventory Management", meta: "+2 · 3 Months" },
                  ].map((course, i) => (
                    <li key={i} className="flex items-start justify-between gap-3 py-1.5 border-b border-slate-100 last:border-0">
                      <span className="font-medium">{course.name}</span>
                      <span className="text-slate-500 text-xs whitespace-nowrap pt-0.5">{course.meta}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 mt-3 italic">Conducted in REGULAR/OFFLINE MODE with the approved syllabus, duration, and eligibility.</p>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-5">
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Verification Links
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      id="cert-sted-home-link"
                      href="https://www.stedcouncil.com/STED/home.php#hm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Official STED Council Home
                    </a>
                    <a
                      id="cert-view-accreditations-link"
                      href="https://www.stedcouncil.com/STED/accredition.php#acradtn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold hover:underline"
                    >
                      View Accreditations
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-500 uppercase mb-3">
                    Official Documents
                  </p>
                  <div className="flex flex-col gap-3">
                    <a
                      id="cert-sted-atc-approval-doc"
                      href="/documents/sted-atc-course-approval-2026-27.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">ATC & Course Approval Certificate</div>
                        <div className="text-slate-500 text-xs">Authorised Training Centre · 1432/EKM/26 · valid till 30 Apr 2027</div>
                      </div>
                      <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <a
                      id="cert-sted-specimen-doc"
                      href="/documents/sted-certificate-specimen.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">Sample Student Certificate</div>
                        <div className="text-slate-500 text-xs">IQA AAA Accredited · Issued by STED Council Board of Examinations</div>
                      </div>
                      <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 space-y-8">
              {/* Global Passport */}
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 rounded-3xl transform rotate-3 scale-95" />
                <div className="relative bg-slate-900 text-white p-10 rounded-3xl shadow-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Award className="w-32 h-32" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    A Global Passport for Your Career
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-8">
                    "Thanks to the IAF Multilateral Recognition Arrangement, your
                    credentials are recognized as equivalent across diverse
                    international regulatory environments."
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-white/10 px-4 py-2 rounded-lg text-sm font-bold backdrop-blur-sm">
                      ISO 9001:2015
                    </div>
                    <div className="bg-white/10 px-4 py-2 rounded-lg text-sm font-bold backdrop-blur-sm">
                      IAF Member
                    </div>
                    <div className="bg-white/10 px-4 py-2 rounded-lg text-sm font-bold backdrop-blur-sm">
                      EIAC Accredited
                    </div>
                  </div>
                </div>
              </div>

              {/* Certificate Slider */}
              <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="relative aspect-[3/4] bg-slate-50">
                  <AnimatePresence mode="wait">
                    <motion.a
                      key={stedSlide}
                      href={stedSlides[stedSlide].pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${stedSlides[stedSlide].title} (PDF)`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 block group"
                    >
                      <img
                        src={stedSlides[stedSlide].image}
                        alt={stedSlides[stedSlide].title}
                        className="w-full h-full object-contain bg-white p-4"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-200" />
                    </motion.a>
                  </AnimatePresence>

                  {/* Prev / Next */}
                  <button
                    type="button"
                    onClick={prevStedSlide}
                    aria-label="Previous certificate"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-slate-700 hover:text-blue-600 transition-colors backdrop-blur-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextStedSlide}
                    aria-label="Next certificate"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-slate-700 hover:text-blue-600 transition-colors backdrop-blur-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Caption + dots */}
                <div className="p-5 bg-white border-t border-slate-100">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-0.5">
                        {`Slide ${stedSlide + 1} of ${stedSlides.length}`}
                      </p>
                      <p className="text-sm font-bold text-slate-900 leading-tight">{stedSlides[stedSlide].title}</p>
                      <p className="text-xs text-slate-500 mt-1">{stedSlides[stedSlide].caption}</p>
                    </div>
                    <a
                      href={stedSlides[stedSlide].pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-blue-600 hover:underline whitespace-nowrap mt-1"
                    >
                      Open PDF →
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    {stedSlides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setStedSlide(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={
                          i === stedSlide
                            ? "h-2 w-6 rounded-full bg-blue-600 transition-all"
                            : "h-2 w-2 rounded-full bg-slate-300 hover:bg-slate-400 transition-all"
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FICS UK Info Section */}
      <div id="fics" className="bg-slate-50 py-24 border-b border-slate-100 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-start">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-3 mb-6 p-3 pr-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <img
                  src="/images/fics-logo.png"
                  alt="FICS UK — Forum for International Certified Scholars"
                  className="h-14 w-auto object-contain"
                />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-blue-600">Accredited By</div>
                  <div className="text-sm font-bold text-slate-900">FICS UK</div>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-heading">
                International Certification by{" "}
                <span className="text-blue-600">FICS UK</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                FICS (Forum for International Certified Scholars) is a prominent
                UK-based association providing performance-based certification
                exams and professional qualifications globally.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Accredited by a prominent UK institution.",
                  "Focuses on professional excellence and job-related skills.",
                  "Empowers students with up-to-date, industry-relevant knowledge.",
                  "Global acceleration through practice test solutions.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="text-slate-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-5">
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Verification & More info
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      id="cert-fics-home-link"
                      href="https://ficsuk.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold hover:underline"
                    >
                      FICS Official Website
                    </a>
                    <a
                      id="cert-fics-verify-link"
                      href="https://ficsuk.com/verify"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Verify FICS Certificate
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-500 uppercase mb-3">
                    Official Documents
                  </p>
                  <div className="flex flex-col gap-3">
                    <a
                      id="cert-fics-institute-doc"
                      href="/documents/fics-institute-validation.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">FICS UK Institute Validation</div>
                        <div className="text-slate-500 text-xs">Authorised Testing Centre · FICSCP1168</div>
                      </div>
                      <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <a
                      id="cert-fics-sample-doc"
                      href="/documents/fics-student-certificate-sample.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">Sample Student Certificate</div>
                        <div className="text-slate-500 text-xs">International Diploma · Logistics & SCM</div>
                      </div>
                      <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-emerald-600/5 rounded-3xl transform -rotate-3 scale-95" />
              <a
                id="cert-fics-institute-image"
                href="/documents/fics-institute-validation.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open FICS UK Institute Validation certificate (PDF)"
                className="relative block rounded-3xl overflow-hidden shadow-2xl group bg-white"
              >
                <img
                  src="/images/fics-institute-validation.png"
                  alt="FICS UK — Courseware Partner certificate for Logistics Gurukul, Authorised Testing Centre (FICSCP1168)"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div>
                    <div className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">FICS UK</div>
                    <div className="text-white font-bold text-sm">View Official Certificate</div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12 font-heading">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  id={`cert-faq-toggle-${index}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-lg">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
