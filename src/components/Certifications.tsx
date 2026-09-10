import { useState } from "react";
import { certificationsData, CertificationItem } from "../data/certificationsData";
import { MdArrowOutward } from "react-icons/md";
import { FaCheckCircle, FaTrophy, FaMedal, FaUsers, FaAward } from "react-icons/fa";
import "./styles/Certifications.css";

const Certifications = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "certificate" | "achievement">("all");

  const filteredItems = certificationsData.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const getMetaIcon = (type: CertificationItem["metaType"]) => {
    switch (type) {
      case "check":
        return <FaCheckCircle />;
      case "trophy":
        return <FaTrophy />;
      case "medal":
        return <FaMedal />;
      case "community":
        return <FaUsers />;
      case "award":
        return <FaAward />;
      default:
        return <FaCheckCircle />;
    }
  };

  return (
    <section className="certifications-section section-container" id="certifications">
      <div className="cert-ambient-glow-1"></div>
      <div className="cert-ambient-glow-2"></div>

      <div className="certifications-container">
        {/* Header */}
        <div className="cert-header">
          <h2>
            Certificates <span>&amp;</span>
            <br />
            Achievements
          </h2>
          <p className="cert-subtitle">
            Recognitions, verified credentials, and competitive milestones across cloud
            engineering, artificial intelligence, and software development.
          </p>
        </div>

        {/* Category Filters */}
        <div className="cert-filter-group" role="tablist" aria-label="Credential filters">
          <button
            className={`cert-filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
            role="tab"
            aria-selected={activeFilter === "all"}
          >
            <span className="cert-filter-dot"></span> All Credentials ({certificationsData.length})
          </button>
          <button
            className={`cert-filter-btn ${activeFilter === "certificate" ? "active" : ""}`}
            onClick={() => setActiveFilter("certificate")}
            role="tab"
            aria-selected={activeFilter === "certificate"}
          >
            <span className="cert-filter-dot"></span> Certificates &amp; Simulations (5)
          </button>
          <button
            className={`cert-filter-btn ${activeFilter === "achievement" ? "active" : ""}`}
            onClick={() => setActiveFilter("achievement")}
            role="tab"
            aria-selected={activeFilter === "achievement"}
          >
            <span className="cert-filter-dot"></span> Achievements &amp; Competitions (4)
          </button>
        </div>

        {/* Timeline & Cards Flow */}
        <div className="cert-timeline-container">
          <div className="cert-timeline-track"></div>

          {filteredItems.map((item) => (
            <div className="cert-timeline-item" key={item.id}>
              <div className="cert-timeline-node"></div>

              <div className="cert-card">
                {/* Tech Corner Accents */}
                <div className="cert-corner-bracket-tl"></div>
                <div className="cert-corner-bracket-br"></div>

                {/* Top Row: Index, Badge, Year */}
                <div className="cert-card-top">
                  <span className="cert-card-num">{item.num}</span>
                  <div className="cert-card-meta-right">
                    <span className={`cert-badge-pill cert-badge-${item.badgeType}`}>
                      {item.badge}
                    </span>
                    <span className="cert-card-year">{item.year}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="cert-card-title">{item.title}</h3>
                <p className="cert-card-desc">{item.description}</p>

                {/* Tags */}
                <div className="cert-card-tags">
                  {item.tags.map((tag, idx) => (
                    <span className="cert-tag-chip" key={idx}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer: Meta & Action */}
                <div className="cert-card-footer">
                  <div className="cert-card-left-info">
                    {getMetaIcon(item.metaType)}
                    <span>{item.metaLabel}</span>
                  </div>

                  {item.proofType === "url" && item.proofUrl && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-card-action-btn"
                      aria-label={`Verify profile for ${item.title}`}
                    >
                      {item.actionText} <MdArrowOutward />
                    </a>
                  )}

                  {item.proofType === "pdf" && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-card-action-btn"
                      aria-label={`View Certificate PDF for ${item.title}`}
                    >
                      {item.actionText} <MdArrowOutward />
                    </a>
                  )}

                  {item.proofType === "none" && (
                    <span className="cert-card-action-badge">
                      {item.actionText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
