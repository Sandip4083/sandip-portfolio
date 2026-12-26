import { useMemo, useState } from "react";
import styled from "styled-components";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaAndroid,
  FaPython,
  FaJava,
  FaChartBar,
  FaDatabase,
  FaAws,
  FaShieldAlt,
  FaLinux,
  FaCogs,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaAward,
} from "react-icons/fa";
import { SiFlutter, SiMongodb } from "react-icons/si";
import { certificates } from "../../data/constants";

/* ── Helpers ── */
const hexToRgba = (hex, alpha) => {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const CERT_META = {
  "React JS": { icon: FaReact, color: "#0ea5e9" },
  JavaScript: { icon: FaJs, color: "#eab308" },
  "HTML & CSS": { icon: FaHtml5, color: "#ea580c" },
  Flutter: { icon: SiFlutter, color: "#0284c7" },
  "Android Mob App": {
    icon: FaAndroid,
    color: "#16a34a",
    label: "Android Mobile App",
  },
  Python: { icon: FaPython, color: "#3776ab" },
  Java: { icon: FaJava, color: "#e11d48" },
  "Data Science": { icon: FaChartBar, color: "#7c3aed" },
  MySQL: { icon: FaDatabase, color: "#00758f" },
  "MongoDB & Node.js": { icon: SiMongodb, color: "#15803d" },
  "DevOps & Cloud Automation": { icon: FaCogs, color: "#6366f1" },
  AWS_Cloud: { icon: FaAws, color: "#d97706", label: "AWS Cloud" },
  "AWS_Data Engg": {
    icon: FaAws,
    color: "#d97706",
    label: "AWS Data Engineering",
  },
  CyberSecurity: { icon: FaShieldAlt, color: "#dc2626", label: "Cyber Security" },
  Linux: { icon: FaLinux, color: "#475569" },
};

const SHORT_CATEGORY = {
  "Web & App Development": "Web & App",
  "Programming Certificates": "Programming",
  "Database Certificates": "Database",
  Others: "Cloud & Others",
};

/* ── Layout ── */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 80px 24px 100px;
  background: linear-gradient(
    180deg,
    transparent,
    ${({ theme }) => theme.accent_amber_soft} 50%,
    transparent
  );

  @media (max-width: 960px) {
    padding: 60px 20px 80px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 1180px;
  gap: 14px;
  z-index: 1;

  @media (max-width: 900px) {
    align-items: center;
  }
`;

const HeaderRow = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: 900px) {
    align-items: center;
  }
`;

const SectionLabel = styled.div`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.accent_amber};
  background: ${({ theme }) => theme.accent_amber_soft};
  border: 1px solid ${({ theme }) => theme.accent_amber_border};
  padding: 6px 18px;
  border-radius: 100px;
  width: fit-content;
`;

const Title = styled.h2`
  font-size: clamp(32px, 4vw, 44px);
  text-align: left;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.6px;
  margin: 0;

  span {
    background: linear-gradient(
      135deg,
      ${({ theme }) =>
        theme.isDark ? "#fbbf24 0%, #f97316 100%" : "#d97706 0%, #ea580c 100%"}
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 900px) {
    text-align: center;
  }
`;

const Desc = styled.p`
  font-size: 15.5px;
  text-align: left;
  max-width: 560px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.65;
  margin: 0;

  @media (max-width: 900px) {
    text-align: center;
  }
`;

const TotalPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.accent_amber};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.accent_amber_border};
  box-shadow: ${({ theme }) =>
    theme.isDark ? "none" : "0 2px 10px rgba(15, 23, 42, 0.05)"};
`;

/* ── Category Filter Pills ── */
const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
  width: 100%;

  @media (max-width: 900px) {
    justify-content: center;
  }
`;

const FilterPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${({ $active, theme }) =>
    $active ? theme.text_primary : theme.card};
  color: ${({ $active, theme }) =>
    $active ? theme.bg : theme.text_secondary};
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.text_primary : theme.border_subtle};
  box-shadow: ${({ $active, theme }) =>
    !$active && !theme.isDark ? "0 1px 4px rgba(15, 23, 42, 0.04)" : "none"};

  .count {
    font-size: 11.5px;
    font-weight: 500;
    opacity: ${({ $active }) => ($active ? 0.78 : 0.6)};
  }

  &:hover {
    border-color: ${({ $active, theme }) =>
      $active ? theme.text_primary : theme.accent_amber_border};
    color: ${({ $active, theme }) =>
      $active ? theme.bg : theme.text_primary};
  }

  @media (max-width: 640px) {
    padding: 7px 13px;
    font-size: 12px;
  }
`;

/* ── Uniform Credential Grid ── */
const CertGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 12px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const CertCard = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 16px;
  border-radius: 16px;
  text-decoration: none;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 4px 16px rgba(0, 0, 0, 0.3)"
      : "0 3px 14px rgba(15, 23, 42, 0.045)"};
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    background 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ $color }) => hexToRgba($color, 0.55)};
    box-shadow: ${({ $color, theme }) =>
      theme.isDark
        ? `0 12px 28px rgba(0, 0, 0, 0.48), 0 0 18px ${hexToRgba($color, 0.14)}`
        : `0 10px 26px rgba(15, 23, 42, 0.09), 0 2px 8px ${hexToRgba($color, 0.12)}`};

    .view-btn {
      background: ${({ $color }) => $color};
      color: #ffffff;
      border-color: ${({ $color }) => $color};
    }

    .icon-box {
      transform: scale(1.06);
    }
  }
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 21px;
  color: ${({ $color }) => $color};
  background: ${({ $color, theme }) =>
    hexToRgba($color, theme.isDark ? 0.16 : 0.11)};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.26)};
  transition: transform 0.22s ease;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
`;

const CertName = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MetaRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};

  .verified {
    color: ${({ theme }) => (theme.isDark ? "#34d399" : "#059669")};
    font-size: 10.5px;
    flex-shrink: 0;
  }
`;

const ViewBtn = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  transition: all 0.22s ease;

  svg {
    font-size: 9px;
  }
`;

const Certificates = () => {
  const allCerts = useMemo(() => {
    return certificates.flatMap((group) =>
      group.certs.map((cert) => ({
        ...cert,
        category: group.title,
        shortCategory: SHORT_CATEGORY[group.title] || group.title,
      }))
    );
  }, []);

  const filterTabs = useMemo(() => {
    return [
      { label: "All", key: "All", count: allCerts.length },
      ...certificates.map((g) => ({
        label: SHORT_CATEGORY[g.title] || g.title,
        key: g.title,
        count: g.certs.length,
      })),
    ];
  }, [allCerts]);

  const [activeFilter, setActiveFilter] = useState("All");

  const visibleCerts = useMemo(() => {
    if (activeFilter === "All") return allCerts;
    return allCerts.filter((c) => c.category === activeFilter);
  }, [activeFilter, allCerts]);

  return (
    <Container id="certificates">
      <Wrapper>
        <HeaderRow>
          <HeaderText>
            <SectionLabel>Achievements</SectionLabel>
            <Title>
              My <span>Certificates</span>
            </Title>
            <Desc>
              Verified certifications and coursework demonstrating continuous
              learning across web, programming, databases, and cloud.
            </Desc>
          </HeaderText>

          <TotalPill>
            <FaAward size={14} />
            <span>{allCerts.length} Verified Credentials</span>
          </TotalPill>
        </HeaderRow>

        <FilterBar role="tablist" aria-label="Certificate categories">
          {filterTabs.map(({ label, key, count }) => (
            <FilterPill
              key={key}
              type="button"
              role="tab"
              aria-selected={activeFilter === key}
              $active={activeFilter === key}
              onClick={() => setActiveFilter(key)}
            >
              <span>{label}</span>
              <span className="count">{count}</span>
            </FilterPill>
          ))}
        </FilterBar>

        <CertGrid>
          {visibleCerts.map((cert, idx) => {
            const meta = CERT_META[cert.name] || {};
            const Icon = meta.icon || FaAward;
            const color = meta.color || "#d97706";
            const displayName = meta.label || cert.name.replace(/_/g, " ");

            return (
              <CertCard
                key={`${cert.category}-${cert.name}-${idx}`}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                $color={color}
                title={`View ${displayName} certificate`}
              >
                <IconBox className="icon-box" $color={color}>
                  <Icon />
                </IconBox>
                <Info>
                  <CertName>{displayName}</CertName>
                  <MetaRow>
                    <FaCheckCircle className="verified" />
                    <span>{cert.shortCategory}</span>
                  </MetaRow>
                </Info>
                <ViewBtn className="view-btn">
                  View <FaExternalLinkAlt />
                </ViewBtn>
              </CertCard>
            );
          })}
        </CertGrid>
      </Wrapper>
    </Container>
  );
};

export default Certificates;
