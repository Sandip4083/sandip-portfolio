import styled from "styled-components";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaAward,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Card = styled.article`
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  border-radius: 22px;
  overflow: hidden;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 14px 36px rgba(0, 0, 0, 0.42)"
      : "0 10px 34px rgba(15, 23, 42, 0.07)"};
  text-align: left;
  position: relative;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease,
    background 0.3s ease;

  /* Top subtle gradient accent line */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.accent_cyan} 0%,
      ${({ theme }) => theme.primary} 55%,
      ${({ theme }) => theme.accent_pink} 100%
    );
  }

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.accent_cyan_border};
    box-shadow: ${({ theme }) =>
      theme.isDark
        ? "0 20px 50px rgba(0, 0, 0, 0.56), 0 0 28px rgba(0, 245, 255, 0.14)"
        : "0 18px 44px rgba(15, 23, 42, 0.11), 0 4px 14px rgba(8, 145, 178, 0.09)"};
  }

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    border-radius: 18px;
  }
`;

const MainSection = styled.div`
  padding: 28px 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  @media (max-width: 640px) {
    padding: 22px 20px;
    gap: 14px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: 520px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const LogoBox = styled.div`
  width: 68px;
  height: 68px;
  border-radius: 16px;
  background: ${({ theme }) => (theme.isDark ? "#121226" : "#ffffff")};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  padding: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 6px 18px rgba(0, 0, 0, 0.35)"
      : "0 4px 14px rgba(15, 23, 42, 0.07)"};

  @media (max-width: 640px) {
    width: 56px;
    height: 56px;
    border-radius: 14px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const SchoolName = styled.h3`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.28;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.3px;
  margin: 0;

  @media (max-width: 640px) {
    font-size: 16.5px;
  }
`;

const DegreeRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14.2px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent_cyan};

  svg {
    font-size: 14px;
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    font-size: 13px;
    align-items: flex-start;

    svg {
      margin-top: 3px;
    }
  }
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 2px;
`;

const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};

  svg {
    font-size: 11px;
    color: ${({ theme }) => theme.primary_text};
  }
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.62;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;

  @media (max-width: 640px) {
    font-size: 13px;
  }
`;

const CourseworkSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.divider};
`;

const CourseworkLabel = styled.span`
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_muted};
`;

const CoursePills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const CoursePill = styled.span`
  font-size: 12px;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 8px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.accent_cyan_soft};
    border-color: ${({ theme }) => theme.accent_cyan_border};
    color: ${({ theme }) => theme.accent_cyan};
    transform: translateY(-1px);
  }

  @media (max-width: 640px) {
    font-size: 11.2px;
    padding: 4px 9px;
  }
`;

/* ── Right Highlight Panel (CGPA Showcase) ── */
const StatPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 28px 22px;
  text-align: center;
  border-left: 1px solid ${({ theme }) => theme.divider};
  background: ${({ theme }) =>
    theme.isDark
      ? "linear-gradient(160deg, rgba(0, 245, 255, 0.08) 0%, rgba(133, 76, 230, 0.14) 100%)"
      : "linear-gradient(160deg, rgba(8, 145, 178, 0.07) 0%, rgba(124, 58, 237, 0.09) 100%)"};

  @media (max-width: 820px) {
    flex-direction: row;
    justify-content: space-between;
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.divider};
    padding: 18px 22px;
    text-align: left;
  }
`;

const StatIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  color: ${({ theme }) => theme.primary_text};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};

  @media (max-width: 820px) {
    display: none;
  }
`;

const StatLabel = styled.span`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_muted};
`;

const StatScore = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
  font-family: "Space Grotesk", "Inter", sans-serif;

  .big {
    font-size: 40px;
    font-weight: 800;
    line-height: 1;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.accent_cyan} 0%,
      ${({ theme }) => theme.primary} 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .scale {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_muted};
  }

  @media (max-width: 820px) {
    .big {
      font-size: 32px;
    }
  }
`;

const PercentPill = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.accent_cyan};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.accent_cyan_border};
`;

const parseSchool = (school = "") => {
  const parts = school.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length <= 1) return { name: school, location: "" };
  return { name: parts[0], location: parts.slice(1).join(", ") };
};

const parseEducationDesc = (desc = "") => {
  const match = desc.match(/^(.*?includes\s+)([^.]+)\.?$/i);
  if (!match) return { summary: desc, subjects: [] };
  const summary = match[1]
    .replace(/\s*My academic background includes\s*$/i, "")
    .trim();
  const subjects = match[2]
    .replace(/\s+and\s+/gi, ", ")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return { summary: summary || desc, subjects };
};

const parseCgpa = (cgpa = "") => {
  const match = cgpa.match(/([\d.]+)\s*(\/\s*\d+)?(?:\s*\(([^)]+)\))?/);
  if (!match) return { score: cgpa, scale: "", percent: "" };
  return {
    score: match[1],
    scale: match[2]?.replace(/\s+/g, "") || "",
    percent: match[3] || "",
  };
};

const EducationCard = ({ education }) => {
  const { name, location } = parseSchool(education.school);
  const { summary, subjects } = parseEducationDesc(education.desc);
  const { score, scale, percent } = parseCgpa(education.cgpa);

  return (
    <Card>
      <MainSection>
        <Header>
          <LogoBox>
            <Image
              src={education.img}
              alt={name}
              loading="eager"
              decoding="async"
            />
          </LogoBox>
          <TitleBlock>
            <SchoolName>{name}</SchoolName>
            <DegreeRow>
              <FaGraduationCap />
              <span>{education.degree}</span>
            </DegreeRow>
            <MetaRow>
              {location && (
                <MetaItem>
                  <FaMapMarkerAlt />
                  <span>{location}</span>
                </MetaItem>
              )}
              {education.date && (
                <MetaItem>
                  <FaCalendarAlt />
                  <span>{education.date}</span>
                </MetaItem>
              )}
            </MetaRow>
          </TitleBlock>
        </Header>

        {summary && <Description>{summary}</Description>}

        {subjects.length > 0 && (
          <CourseworkSection>
            <CourseworkLabel>Core Coursework</CourseworkLabel>
            <CoursePills>
              {subjects.map((subject, idx) => (
                <CoursePill key={idx}>{subject}</CoursePill>
              ))}
            </CoursePills>
          </CourseworkSection>
        )}
      </MainSection>

      {education.cgpa && (
        <StatPanel>
          <StatIcon>
            <FaAward />
          </StatIcon>
          <div>
            <StatLabel>CGPA</StatLabel>
            <StatScore>
              <span className="big">{score}</span>
              {scale && <span className="scale">{scale}</span>}
            </StatScore>
          </div>
          {percent && <PercentPill>{percent}</PercentPill>}
        </StatPanel>
      )}
    </Card>
  );
};

export default EducationCard;
