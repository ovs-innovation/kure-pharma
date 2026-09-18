import React from "react";
import {
  FiShield,
  FiTruck,
  FiFileText,
  FiCheckCircle,
  FiInfo,
  FiMapPin,
  FiPhoneCall,
  FiMail,
} from "react-icons/fi";
import Layout from "@layout/Layout";
import PageHero from "@components/ui/PageHero";
import PolicyContentRenderer from "@components/policy/PolicyContentRenderer";
import { KURE_POLICY_CONTACT } from "@utils/policyPages";

const TRUST_BADGES = [
  {
    icon: FiShield,
    title: "CDSCO Compliant",
    desc: "Drugs & Cosmetics Act 1940",
  },
  {
    icon: FiTruck,
    title: "Validated Cold Chain",
    desc: "2°C to 8°C temperature control",
  },
  {
    icon: FiFileText,
    title: "Prescription Protocol",
    desc: "Schedule H & H1 verification",
  },
  {
    icon: FiCheckCircle,
    title: "Pan-India Sourcing",
    desc: "Hospitals, clinics & pharmacies",
  },
];

const PolicyPageLayout = ({
  title,
  highlight = "Pharmaceutical Wholesale & Supply Governance",
  subtitle = "Statutory terms, CDSCO-compliant sourcing protocols, Schedule H/H1 prescription compliance, and temperature-controlled logistics governing medical supplies across India.",
  breadcrumb,
  lastUpdated,
  cmsHtml,
  sections = [],
  loading,
  error,
}) => {
  return (
    <Layout
      title={`${title} - Kure Pharma | Trusted Pharmaceutical Distributor`}
      description={`${title} governing pharmaceutical supply, cold chain delivery, and regulatory compliance at Kure Pharma.`}
    >
      {/* Page Hero Banner */}
      <PageHero
        breadcrumb={breadcrumb || title}
        title={title}
        highlight={highlight}
        subtitle={subtitle}
        bgImage="/hero-indian-pharma.png"
      />

      {/* Pharmaceutical Trust & Compliance Strip */}
      <section className="bg-[#FFF9F0] border-b border-[#E8DCC8]">
        <div className="kure-container py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {TRUST_BADGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white border border-[#B8860B]/25 text-[#B8860B] flex items-center justify-center flex-shrink-0 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#1A2E5B] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#5C5348] leading-tight mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area - Full-Width Elegant Pharmaceutical Document */}
      <main className="bg-[#F7F4EE] py-10 lg:py-16">
        <div className="kure-container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-[#E8DCC8] shadow-sm p-6 sm:p-10 lg:p-14 space-y-10">
            {/* Statutory Wholesale Notice Banner */}
            <div className="bg-[#FFF9F0] border border-[#B8860B]/30 rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#B8860B]/20">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1A2E] uppercase tracking-wider">
                  <FiInfo className="w-4 h-4" />
                  Statutory Wholesale Notice
                </span>
                {lastUpdated && (
                  <span className="text-xs font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                    {lastUpdated}
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#5C5348] leading-relaxed">
                <strong className="text-[#1A2E5B]">Kure Pharma</strong> operates as a registered pharmaceutical distributor and wholesaler under the regulatory purview of the <strong className="text-[#1A2E5B]">Central Drugs Standard Control Organisation (CDSCO)</strong> and the <strong className="text-[#1A2E5B]">Drugs & Cosmetics Act, 1940 and Rules 1945</strong>. All institutional transactions and supplies of restricted schedule drugs strictly mandate valid practitioner prescriptions and licensed entity verification.
              </p>
            </div>

            {/* Section-by-Section Content */}
            <PolicyContentRenderer
              cmsHtml={cmsHtml}
              sections={sections}
              loading={loading}
              error={error}
            />

            {/* Bottom Corporate Hub & Compliance Help Card */}
            <div className="bg-[#FFF9F0] border border-[#E8DCC8] rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#1A2E5B] text-white flex items-center justify-center flex-shrink-0 mt-1 shadow-xs">
                  <FiMapPin className="w-5 h-5" />
                </span>
                <div className="space-y-2 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#1A2E5B]">
                    Registered Corporate Hub & Compliance Redressal
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    Flat No 308, 3rd Floor Rakesh Deep, Commercial Plot No 11, Yusuf Sarai Community Centre, New Delhi-110049, India.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                    <a
                      href={`tel:${KURE_POLICY_CONTACT.phone.replace(/\s/g, "")}`}
                      className="inline-flex items-center gap-1.5 text-[#1A2E5B] font-semibold hover:text-[#B8860B] transition-colors"
                    >
                      <FiPhoneCall className="w-4 h-4" />
                      <span>{KURE_POLICY_CONTACT.phone}</span>
                    </a>
                    <a
                      href={`mailto:${KURE_POLICY_CONTACT.email}`}
                      className="inline-flex items-center gap-1.5 text-[#1A2E5B] font-semibold hover:text-[#B8860B] transition-colors"
                    >
                      <FiMail className="w-4 h-4" />
                      <span>{KURE_POLICY_CONTACT.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default PolicyPageLayout;
