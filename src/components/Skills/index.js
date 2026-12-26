import { useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaExternalLinkAlt,
  FaCertificate,
  FaBriefcase,
  FaFolderOpen,
  FaRocket,
} from "react-icons/fa";
import {
  SiTypescript,
  SiMysql,
  SiMongodb,
  SiFlutter,
  SiAndroidstudio,
  SiVisualstudiocode,
  SiOpenai,
} from "react-icons/si";
import {
  Bio,
  certificates,
  experiences,
  projects,
  skills,
} from "../../data/constants";

const ClaudeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <line x1="12" y1="2.5" x2="12" y2="21.5" />
    <line x1="2.5" y1="12" x2="21.5" y2="12" />
    <line x1="5.2" y1="5.2" x2="18.8" y2="18.8" />
    <line x1="18.8" y1="5.2" x2="5.2" y2="18.8" />
    <line x1="7.4" y1="3.4" x2="16.6" y2="20.6" />
    <line x1="20.6" y1="7.4" x2="3.4" y2="16.6" />
  </svg>
);

/* ── Helpers ── */
const hexToRgba = (hex, alpha) => {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/* ── Metadata: icons, accent colors, tag aliases & factual summaries ── */
const SKILL_META = {
  "React Js": {
    icon: FaReact,
    color: "#0ea5e9",
    aliases: ["react", "react.js", "react js", "reactjs"],
    summary:
      "Built responsive single-page web apps, interactive dashboards, Kanban boards, and dynamic billing interfaces using reusable React components.",
    certNames: ["React JS"],
  },
  HTML: {
    icon: FaHtml5,
    color: "#ea580c",
    aliases: ["html", "html5"],
    summary:
      "Structured semantic, accessible web pages for campus transport, billing, kids learning, and anonymous feedback platforms.",
    certNames: ["HTML & CSS"],
  },
  CSS: {
    icon: FaCss3Alt,
    color: "#2563eb",
    aliases: ["css", "css3"],
    summary:
      "Designed responsive layouts, animations, and polished dark/light interfaces across desktop and mobile screen sizes.",
    certNames: ["HTML & CSS"],
  },
  JavaScript: {
    icon: FaJs,
    color: "#eab308",
    aliases: ["js", "javascript"],
    summary:
      "Implemented core application logic, interactive quizzes, dynamic billing updates, form handling, and API integration across web apps.",
    certNames: ["JavaScript"],
  },
  TypeScript: {
    icon: SiTypescript,
    color: "#3178c6",
    aliases: ["ts", "typescript"],
    summary:
      "Added static typing and safer component/API contracts in modern full-stack web apps like TaskFlow and SilentPing.",
    certNames: [],
  },
  Flutter: {
    icon: SiFlutter,
    color: "#0284c7",
    aliases: ["flutter", "dart"],
    summary:
      "Developed cross-platform mobile apps with local notifications, SharedPreferences persistence, and real-time currency conversion.",
    certNames: ["Flutter"],
  },
  "Node Js": {
    icon: FaNodeJs,
    color: "#16a34a",
    aliases: ["node", "node.js", "node js", "nodejs", "nestjs", "express"],
    summary:
      "Built backend APIs, JWT access/refresh token authentication, and cookie-based session management for the Customer Engagement Task Tracker.",
    certNames: ["MongoDB & Node.js"],
  },
  Python: {
    icon: FaPython,
    color: "#3776ab",
    aliases: ["python"],
    summary:
      "Used for programming fundamentals, machine learning workflows, data preprocessing, and algorithmic problem-solving.",
    certNames: ["Python"],
  },
  MySQL: {
    icon: SiMysql,
    color: "#00758f",
    aliases: ["mysql", "sql"],
    summary:
      "Applied relational database concepts, schema design, and SQL querying backed by formal B.Tech DBMS coursework and certification.",
    certNames: ["MySQL"],
  },
  MongoDB: {
    icon: SiMongodb,
    color: "#15803d",
    aliases: ["mongodb", "mongo"],
    summary:
      "Integrated NoSQL document storage for managing customer engagement tasks, user accounts, and authentication data in MERN applications.",
    certNames: ["MongoDB & Node.js"],
  },
  Java: {
    icon: FaJava,
    color: "#e11d48",
    aliases: ["java"],
    summary:
      "Strong foundation in Object-Oriented Programming, Data Structures & Algorithms, and Android application development.",
    certNames: ["Java"],
  },
  "Android Studio": {
    icon: SiAndroidstudio,
    color: "#059669",
    aliases: ["android studio", "android"],
    summary:
      "Configured, built, debugged, and tested native and cross-platform Android mobile applications in Android Studio.",
    certNames: ["Android Mob App"],
  },
  Git: {
    icon: FaGitAlt,
    color: "#f97316",
    aliases: ["git"],
    summary:
      "Used for version control, branching, commit history management, and clean code workflows across all portfolio projects.",
    certNames: [],
  },
  GitHub: {
    icon: FaGithub,
    color: "#6366f1",
    aliases: ["github"],
    summary:
      "Hosts all source repositories, project documentation, and automated CI/CD deployment to GitHub Pages via GitHub Actions.",
    certNames: [],
    profileLink: true,
  },
  ChatGPT: {
    icon: SiOpenai,
    color: "#10a37f",
    aliases: ["chatgpt", "openai"],
    summary:
      "Used for rapid prototyping, debugging, brainstorming system flows, and accelerating learning across full-stack development.",
    certNames: [],
  },
  Claude: {
    icon: ClaudeIcon,
    color: "#d97757",
    aliases: ["claude", "anthropic"],
    summary:
      "Used for code reviews, refactoring React/Node.js logic, writing clear documentation, and resolving complex edge cases.",
    certNames: [],
  },
  Antigravity: {
    icon: FaRocket,
    color: "#6366f1",
    aliases: ["antigravity"],
    summary:
      "Agentic AI coding IDE used to streamline development workflows, optimize media assets, automate GitHub Actions deployment, and iterate faster on features.",
    certNames: [],
  },
  "VS Code": {
    icon: SiVisualstudiocode,
    color: "#0284c7",
    aliases: ["vs code", "vscode"],
    summary:
      "Primary development environment for React, Node.js, TypeScript, Python, and Flutter projects.",
    certNames: [],
  },
};

/* ── Animations ── */
const fadePanel = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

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
    ${({ theme }) => theme.primary_soft} 50%,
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

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 900px) {
    align-items: center;
    text-align: center;
  }
`;

const Title = styled.h2`
  font-size: clamp(32px, 4vw, 44px);
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.6px;
  font-family: "Space Grotesk", "Inter", sans-serif;
  margin: 0;

  span {
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.accent_cyan} 0%,
      ${({ theme }) => theme.primary} 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Desc = styled.p`
  font-size: 15.5px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
  margin: 0;
`;

/* ── Category Pills ── */
const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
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
  font-size: 13.5px;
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
    font-size: 12px;
    font-weight: 500;
    opacity: ${({ $active }) => ($active ? 0.78 : 0.6)};
  }

  &:hover {
    border-color: ${({ $active, theme }) =>
      $active ? theme.text_primary : theme.primary_border};
    color: ${({ $active, theme }) =>
      $active ? theme.bg : theme.text_primary};
  }

  @media (max-width: 640px) {
    padding: 7px 13px;
    font-size: 12.5px;
  }
`;

/* ── Main Split Layout ── */
const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, 1fr);
  gap: 24px;
  width: 100%;
  margin-top: 10px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const TilesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 12px;
  width: 100%;

  @media (max-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }

  @media (max-width: 360px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const SkillTile = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 102px;
  padding: 16px 10px;
  border-radius: 16px;
  cursor: pointer;
  font-family: inherit;
  text-align: center;
  background: ${({ $active, $color, theme }) =>
    $active
      ? hexToRgba($color, theme.isDark ? 0.14 : 0.1)
      : theme.card_alpha};
  border: 1.5px solid
    ${({ $active, $color, theme }) =>
      $active ? $color : theme.border_subtle};
  box-shadow: ${({ $active, $color, theme }) =>
    $active
      ? `0 6px 20px ${hexToRgba($color, theme.isDark ? 0.22 : 0.18)}`
      : theme.isDark
        ? "none"
        : "0 2px 10px rgba(15, 23, 42, 0.04)"};
  transition: all 0.22s ease;

  .icon-box {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: ${({ $active, $color, theme }) =>
      $active
        ? $color
        : theme.isDark
          ? "rgba(226, 232, 240, 0.58)"
          : "rgba(71, 85, 105, 0.72)"};
    transition: color 0.22s ease, transform 0.22s ease;
  }

  .name {
    font-size: 13px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: ${({ $active, theme }) =>
      $active ? theme.text_primary : theme.text_secondary};
    line-height: 1.25;
    overflow-wrap: break-word;
  }

  &:hover {
    border-color: ${({ $color }) => hexToRgba($color, 0.6)};
    transform: translateY(-2px);

    .icon-box {
      color: ${({ $color }) => $color};
      transform: scale(1.08);
    }

    .name {
      color: ${({ theme }) => theme.text_primary};
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ $color }) => $color};
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    min-height: 88px;
    padding: 12px 6px;
    gap: 8px;
    border-radius: 14px;

    .icon-box {
      font-size: 24px;
    }

    .name {
      font-size: 11.5px;
    }
  }
`;

/* ── Sticky Detail Panel ── */
const DetailPanel = styled.aside`
  position: sticky;
  top: 96px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.35)};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 16px 40px rgba(0, 0, 0, 0.45)"
      : "0 12px 34px rgba(15, 23, 42, 0.08)"};
  transition: border-color 0.25s ease, background 0.3s ease;

  @media (max-width: 960px) {
    position: static;
  }
`;

const PanelAccentBar = styled.div`
  height: 4px;
  width: 100%;
  background: ${({ $color }) => $color};
`;

const PanelBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${fadePanel} 0.25s ease;

  @media (max-width: 640px) {
    padding: 20px;
    gap: 16px;
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const PanelIconBox = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: ${({ $color }) => $color};
  background: ${({ $color, theme }) =>
    hexToRgba($color, theme.isDark ? 0.16 : 0.12)};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.28)};
`;

const PanelMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  .category {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.text_muted};
  }

  .title {
    font-size: 22px;
    font-weight: 800;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
    line-height: 1.2;
    margin: 0;
  }
`;

const SummaryText = styled.p`
  font-size: 14px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const SubSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SubHeading = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_muted};
`;

const ProjectPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const ProjectPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 100px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.primary_text};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};
  transition: all 0.2s ease;

  svg {
    font-size: 10px;
    opacity: 0.75;
  }

  &:hover {
    background: ${({ theme }) => theme.primary_hover_bg};
    border-color: ${({ theme }) => theme.primary_hover_border};
    transform: translateY(-1px);
  }
`;

const InfoCard = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 12px;
  text-decoration: none;
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  transition: all 0.2s ease;

  .main {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .role {
    font-size: 13.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
  }

  .sub {
    font-size: 12px;
    color: ${({ theme }) => theme.text_secondary};
  }

  .ext {
    font-size: 11px;
    color: ${({ theme }) => theme.text_muted};
    flex-shrink: 0;
  }

  &:hover {
    border-color: ${({ theme }) => theme.primary_border};
    background: ${({ theme }) => theme.primary_soft};

    .ext {
      color: ${({ theme }) => theme.primary_text};
    }
  }
`;

const CleanTitle = (title) => title.replace(/\s+/g, " ").trim();

const Skills = () => {
  const allSkills = useMemo(() => {
    return skills.flatMap((group) =>
      group.skills.map((item) => ({
        ...item,
        category: group.title,
      }))
    );
  }, []);

  const categories = useMemo(() => {
    return [
      { label: "All", count: allSkills.length },
      ...skills.map((g) => ({ label: g.title, count: g.skills.length })),
    ];
  }, [allSkills]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedName, setSelectedName] = useState(() =>
    allSkills.some((s) => s.name === "JavaScript")
      ? "JavaScript"
      : allSkills[0]?.name || ""
  );

  const visibleSkills = useMemo(() => {
    if (activeCategory === "All") return allSkills;
    return allSkills.filter((s) => s.category === activeCategory);
  }, [activeCategory, allSkills]);

  const selectedSkill = useMemo(() => {
    return (
      visibleSkills.find((s) => s.name === selectedName) ||
      visibleSkills[0] ||
      null
    );
  }, [visibleSkills, selectedName]);

  const handleCategoryChange = (label) => {
    setActiveCategory(label);
    const nextList =
      label === "All"
        ? allSkills
        : allSkills.filter((s) => s.category === label);
    if (!nextList.some((s) => s.name === selectedName) && nextList[0]) {
      setSelectedName(nextList[0].name);
    }
  };

  // Compute matching projects, experiences & certificates for selected skill
  const meta = selectedSkill ? SKILL_META[selectedSkill.name] || {} : {};
  const accentColor = meta.color || "#7c3aed";
  const SelectedIcon = meta.icon || FaCodeFallback;
  const aliases = (meta.aliases || [selectedSkill?.name || ""]).map((a) =>
    a.toLowerCase()
  );

  const matchedProjects = selectedSkill
    ? projects.filter((p) =>
        p.tags?.some((tag) => aliases.includes(tag.toLowerCase().trim()))
      )
    : [];

  const matchedExperiences = selectedSkill
    ? experiences.filter((exp) =>
        exp.skills?.some((s) => aliases.includes(s.toLowerCase().trim()))
      )
    : [];

  const allCerts = useMemo(
    () => certificates.flatMap((group) => group.certs),
    []
  );

  const matchedCerts = selectedSkill
    ? allCerts.filter((c) => meta.certNames?.includes(c.name))
    : [];

  return (
    <Container id="skills">
      <Wrapper>
        <Header>
          <Title>
            Technical <span>Skills</span>
          </Title>
          <Desc>Pick a skill to see where I have used it.</Desc>
        </Header>

        <FilterBar role="tablist" aria-label="Skill categories">
          {categories.map(({ label, count }) => (
            <FilterPill
              key={label}
              type="button"
              role="tab"
              aria-selected={activeCategory === label}
              $active={activeCategory === label}
              onClick={() => handleCategoryChange(label)}
            >
              <span>{label}</span>
              <span className="count">{count}</span>
            </FilterPill>
          ))}
        </FilterBar>

        <ContentGrid>
          <TilesGrid>
            {visibleSkills.map((item) => {
              const itemMeta = SKILL_META[item.name] || {};
              const Icon = itemMeta.icon;
              const color = itemMeta.color || "#7c3aed";
              const isActive = selectedSkill?.name === item.name;
              return (
                <SkillTile
                  key={item.name}
                  type="button"
                  $active={isActive}
                  $color={color}
                  aria-pressed={isActive}
                  onClick={() => setSelectedName(item.name)}
                >
                  <span className="icon-box">
                    {Icon ? (
                      <Icon />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.name}
                        width={28}
                        height={28}
                        decoding="async"
                        style={{ objectFit: "contain" }}
                      />
                    )}
                  </span>
                  <span className="name">{item.name}</span>
                </SkillTile>
              );
            })}
          </TilesGrid>

          {selectedSkill && (
            <DetailPanel $color={accentColor} aria-live="polite">
              <PanelAccentBar $color={accentColor} />
              <PanelBody key={selectedSkill.name}>
                <PanelHeader>
                  <PanelIconBox $color={accentColor}>
                    <SelectedIcon />
                  </PanelIconBox>
                  <PanelMeta>
                    <span className="category">{selectedSkill.category}</span>
                    <h3 className="title">{selectedSkill.name}</h3>
                  </PanelMeta>
                </PanelHeader>

                {meta.summary && <SummaryText>{meta.summary}</SummaryText>}

                {matchedProjects.length > 0 && (
                  <SubSection>
                    <SubHeading>
                      <FaFolderOpen size={11} />
                      Projects ({matchedProjects.length})
                    </SubHeading>
                    <ProjectPills>
                      {matchedProjects.map((project) => (
                        <ProjectPill
                          key={project.id}
                          href={project.Live || project.About || "#projects"}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={CleanTitle(project.title)}
                        >
                          <span>{CleanTitle(project.title).split("–")[0].split("-")[0].trim()}</span>
                          <FaExternalLinkAlt />
                        </ProjectPill>
                      ))}
                    </ProjectPills>
                  </SubSection>
                )}

                {matchedExperiences.length > 0 && (
                  <SubSection>
                    <SubHeading>
                      <FaBriefcase size={11} />
                      Experience
                    </SubHeading>
                    {matchedExperiences.map((exp) => (
                      <InfoCard
                        key={exp.id}
                        href={exp.live || "#experience"}
                        target={exp.live ? "_blank" : undefined}
                        rel={exp.live ? "noopener noreferrer" : undefined}
                      >
                        <div className="main">
                          <span className="role">{exp.role}</span>
                          <span className="sub">
                            {exp.company} · {exp.date}
                          </span>
                        </div>
                        {exp.live && <FaExternalLinkAlt className="ext" />}
                      </InfoCard>
                    ))}
                  </SubSection>
                )}

                {matchedCerts.length > 0 && (
                  <SubSection>
                    <SubHeading>
                      <FaCertificate size={11} />
                      Certification
                    </SubHeading>
                    {matchedCerts.map((cert) => (
                      <InfoCard
                        key={cert.name}
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="main">
                          <span className="role">{cert.name} Certificate</span>
                          <span className="sub">View verified credential</span>
                        </div>
                        <FaExternalLinkAlt className="ext" />
                      </InfoCard>
                    ))}
                  </SubSection>
                )}

                {meta.profileLink && (
                  <SubSection>
                    <ProjectPills>
                      <ProjectPill
                        href={Bio.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>View GitHub Profile</span>
                        <FaExternalLinkAlt />
                      </ProjectPill>
                    </ProjectPills>
                  </SubSection>
                )}
              </PanelBody>
            </DetailPanel>
          )}
        </ContentGrid>
      </Wrapper>
    </Container>
  );
};

const FaCodeFallback = () => null;

export default Skills;
