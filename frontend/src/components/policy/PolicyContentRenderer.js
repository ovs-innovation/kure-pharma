import React from "react";
import Link from "next/link";
import parse from "html-react-parser";
import { FiCheckCircle, FiInfo, FiExternalLink } from "react-icons/fi";
import useUtilsFunction from "@hooks/useUtilsFunction";
import { flattenPolicySections } from "@utils/policyPages";

const PolicyContentRenderer = ({ cmsHtml, sections = [], loading, error }) => {
  const { showingTranslateValue } = useUtilsFunction();
  const htmlContent = showingTranslateValue(cmsHtml);
  const hasSections = Array.isArray(sections) && sections.length > 0;
  const blocks = !hasSections ? flattenPolicySections(sections) : [];

  // If loading and we have no static sections or CMS HTML, show skeleton
  if (loading && !hasSections && !htmlContent) {
    return (
      <div className="space-y-4 animate-pulse">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-20 bg-gray-100 rounded-xl w-full" />
        ))}
      </div>
    );
  }

  // If CMS HTML is available from admin customizations, render it
  if (htmlContent && String(htmlContent).trim()) {
    return (
      <div className="policy-document bg-white rounded-2xl border border-[#e8dcc8] p-6 sm:p-8 shadow-sm text-sm sm:text-base text-gray-700 leading-relaxed [&_h1]:text-xl [&_h1]:font-black [&_h1]:text-[#1A2E5B] [&_h1]:mb-4 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#1A2E5B] [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#1A2E5B] [&_h3]:mb-3 [&_p]:mb-4 [&_p]:last:mb-0 [&_li]:mb-2 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-4 [&_a]:text-[#1A2E5B] [&_a]:font-semibold [&_a]:hover:text-[#B8860B] [&_a]:underline">
        {parse(htmlContent)}
      </div>
    );
  }

  // If structured sections exist, render styled pharmaceutical document sections
  if (hasSections) {
    return (
      <div className="space-y-10">
        {sections.map((section, idx) => {
          const sectionNum = String(idx + 1).padStart(2, "0");
          const sectionId =
            section.id ||
            `section-${idx + 1}`;

          return (
            <section
              key={sectionId}
              id={sectionId}
              className="scroll-mt-28 pb-10 border-b border-[#E8DCC8]/70 last:border-0 last:pb-0"
            >
              {/* Header row */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#1A2E5B] text-white font-black text-xs flex items-center justify-center shadow-xs flex-shrink-0">
                  {sectionNum}
                </span>
                {section.badge && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B] bg-[#FFF9F0] border border-[#B8860B]/25 px-3 py-1 rounded-full">
                    {section.badge}
                  </span>
                )}
              </div>

              {/* Title */}
              {section.title && (
                <h2 className="text-xl sm:text-2xl font-black text-[#1A2E5B] mb-4 tracking-tight">
                  {section.title}
                </h2>
              )}

              {/* Callout box if present */}
              {section.callout && (
                <div className="my-5 p-5 rounded-xl bg-[#FFF9F0] border-l-4 border-[#B8860B] text-sm sm:text-base text-[#5C5348] flex items-start gap-3">
                  <FiInfo className="w-5 h-5 text-[#B8860B] flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-medium">{section.callout}</p>
                </div>
              )}

              {/* Paragraphs */}
              {section.paragraphs?.length > 0 && (
                <div className="space-y-3.5 text-base sm:text-[17px] text-gray-700 leading-relaxed font-normal">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              )}

              {/* Bullet list in 2 columns on tablet/desktop */}
              {section.list?.length > 0 && (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {section.list.map((item, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-100 flex items-start gap-3 text-sm sm:text-base text-gray-700 leading-relaxed"
                    >
                      <FiCheckCircle className="w-4 h-4 text-[#138808] flex-shrink-0 mt-1" />
                      <span className="flex-1">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Inline link block */}
              {section.link && (
                <div className="mt-4 text-base sm:text-[17px] text-gray-700">
                  {section.linkPrefix || ""}
                  <Link
                    href={section.link.href}
                    className="inline-flex items-center gap-1 font-bold text-[#1A2E5B] hover:text-[#B8860B] underline transition-colors"
                  >
                    <span>{section.link.label}</span>
                    <FiExternalLink className="w-3.5 h-3.5 inline" />
                  </Link>
                </div>
              )}

              {/* Paragraphs after */}
              {section.paragraphsAfter?.length > 0 && (
                <div className="mt-4 space-y-3.5 text-base sm:text-[17px] text-gray-700 leading-relaxed font-normal">
                  {section.paragraphsAfter.map((para, paIdx) => (
                    <p key={paIdx}>{para}</p>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    );
  }

  // Fallback for flat blocks if passed
  if (blocks.length > 0) {
    return (
      <div className="bg-white border border-[#E8DCC8] rounded-2xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
        {blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h2
                key={index}
                id={block.id}
                className="text-lg font-black text-[#1A2E5B] mt-6 mb-2 first:mt-0"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === "callout") {
            return (
              <div
                key={index}
                className="p-4 rounded-xl bg-[#FFF9F0] border-l-4 border-[#B8860B] text-sm text-[#5C5348] font-medium"
              >
                {block.text}
              </div>
            );
          }

          if (block.type === "list") {
            return (
              <ul key={index} className="mb-4 space-y-2">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2">
                    <FiCheckCircle className="w-4 h-4 text-[#138808] flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }

          if (block.type === "link") {
            return (
              <p key={index} className="mb-4 last:mb-0">
                {block.prefix}
                <Link
                  href={block.href}
                  className="text-[#1A2E5B] font-bold hover:text-[#B8860B] underline"
                >
                  {block.label}
                </Link>
              </p>
            );
          }

          return (
            <p key={index} className="mb-4 last:mb-0">
              {block.text}
            </p>
          );
        })}
      </div>
    );
  }

  // If there's an actual error and no fallback content exists
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
        {error?.response?.data?.message || error?.message || "Unable to load policy."}
      </div>
    );
  }

  return (
    <p className="text-sm text-gray-500">Policy content is not available right now.</p>
  );
};

export default PolicyContentRenderer;
