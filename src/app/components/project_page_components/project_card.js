"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const themeColors = {
  primaryText: "#2c7a7b",
};

const ProjectCard = ({
  title,
  subtitle,
  tag,
  description,
  techStack,
  imageUrl,
  actionButtons = [],
  path,
}) => {
  const [isHovering, setIsHovering] = useState(false);

  const hasLink = actionButtons.some((b) => Boolean(b.link) && !b.disabled);

  const handleCardClick = () => {
    const primaryLink = actionButtons.find((b) => b.link && !b.disabled)?.link;
    if (!primaryLink || typeof window === "undefined") {
      return;
    }
    window.open(primaryLink, "_blank", "noopener,noreferrer");
  };

  const isLargeScreen =
    typeof window !== "undefined" && window.innerWidth >= 1024;

  const renderDescription = () => {
    if (Array.isArray(description)) {
      return (
        <ul className="text-gray-600 text-xs sm:text-sm space-y-2 pl-4">
          {description.map((point, index) => (
            <li key={index} className="relative leading-relaxed">
              <span className="absolute -left-4 top-2 w-1.5 h-1.5 rounded-full bg-[#2c7a7b]"></span>
              {point}
            </li>
          ))}
        </ul>
      );
    } else {
      return (
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{description}</p>
      );
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-200 hover:border-[#2c7a7b] group hover:-translate-y-1 ${
        hasLink ? "cursor-pointer" : "cursor-default"
      }`}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Image Container with Badge */}
      <div className="w-full h-52 overflow-hidden relative bg-gray-100">
        <img
          src={imageUrl}
          alt={`${title} mockup`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        {tag && (
          <div className="absolute top-3 right-3 z-10">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-md backdrop-blur-md ${
              tag.includes('Live') 
                ? 'bg-emerald-500 text-white'
                : tag.includes('10K') 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-900/80 text-white'
            }`}>
              {tag}
            </span>
          </div>
        )}

        {/* Hover Overlay */}
        {/*
        <div className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isHovering ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}>
          <span className="px-4 py-2 rounded-full bg-white text-gray-900 font-bold text-xs shadow-lg transform group-hover:scale-105 transition-transform flex items-center gap-1.5">
            View Design Details ↗
          </span>
        </div>
        */}
      </div>

      {/* Content */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#2c7a7b] transition-colors">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs font-semibold text-[#2c7a7b] mt-0.5 mb-3">
              {subtitle}
            </p>
          )}

          <div className="mt-2 mb-4">{renderDescription()}</div>
        </div>

        <div>
          <div className="pt-3 border-t border-gray-100">
            <p className="text-[11px] font-semibold uppercase text-gray-400 tracking-wider mb-2">
              Design & Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {Array.isArray(techStack)
                ? techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-gray-50 border border-gray-200 text-gray-700"
                    >
                      {tech}
                    </span>
                  ))
                : techStack.split(",").map((tech, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-teal-50/60 border border-teal-200/60 text-[#2c7a7b]"
                    >
                      {tech.trim()}
                    </span>
                  ))}
            </div>
          </div>

          {/* Action Buttons */}
          {actionButtons && actionButtons.length > 0 && (
            <div className="flex items-center gap-2 pt-4 mt-3 border-t border-gray-100">
              {actionButtons.map((button, idx) => {
                const isDisabled = Boolean(button.disabled) || !button.link;
                if (isDisabled) {
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled
                      aria-disabled="true"
                      onClick={(e) => e.stopPropagation()}
                      title="Case study unavailable"
                      className="flex-1 py-2.5 px-4 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold bg-gray-100 text-gray-400 cursor-not-allowed opacity-70 select-none"
                    >
                      <span>{button.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-60" />
                    </button>
                  );
                }
                return (
                  <a
                    key={idx}
                    href={button.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title={button.title}
                    className="group/btn flex-1 py-2.5 px-4 border border-gray-200 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-teal-50 hover:border-[#2c7a7b] hover:text-[#2c7a7b] hover:shadow-sm"
                  >
                    <span>{button.title}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

