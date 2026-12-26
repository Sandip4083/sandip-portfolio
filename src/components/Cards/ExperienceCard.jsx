import styled from "styled-components";
import {
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaBuilding,
  FaFileAlt,
} from "react-icons/fa";

const Card = styled.article`
  width: 100%;
  box-sizing: border-box;
  position: relative;
  border-radius: 18px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  padding: 20px 24px 18px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow: hidden;
  text-align: left;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 10px 28px rgba(0, 0, 0, 0.38)"
      : "0 6px 24px rgba(15, 23, 42, 0.06)"};
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease,
    background 0.3s ease;

  /* Refined left accent stripe */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.accent_cyan} 0%,
      ${({ theme }) => theme.primary} 100%
    );
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.primary_border};
    box-shadow: ${({ theme }) =>
      theme.isDark
        ? "0 16px 40px rgba(0, 0, 0, 0.5), 0 0 24px rgba(133, 76, 230, 0.14)"
        : "0 12px 32px rgba(15, 23, 42, 0.09), 0 4px 12px rgba(124, 58, 237, 0.08)"};
  }

  @media (max-width: 768px) {
    padding: 16px 16px 16px 20px;
    gap: 12px;
    border-radius: 15px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`;

const LogoBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: ${({ theme }) => (theme.isDark ? "#0d0d1c" : "#f8fafc")};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.isDark ? "none" : "0 2px 8px rgba(15, 23, 42, 0.05)"};

  @media (max-width: 640px) {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 9px;
  display: block;
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
`;

const Role = styled.h3`
  font-size: 19px;
  font-weight: 700;
  line-height: 1.25;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.2px;
  margin: 0;

  @media (max-width: 640px) {
    font-size: 16.5px;
  }
`;

const CompanyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};

  svg {
    font-size: 12px;
    color: ${({ theme }) => theme.primary_text};
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    font-size: 13px;
  }
`;

const DateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 13px;
  border-radius: 100px;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  color: ${({ theme }) => theme.accent_cyan};
  background: ${({ theme }) => theme.accent_cyan_soft};
  border: 1px solid ${({ theme }) => theme.accent_cyan_border};

  svg {
    font-size: 11px;
  }

  @media (max-width: 640px) {
    font-size: 11.5px;
    padding: 5px 11px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.divider};
`;

const BulletList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const BulletItem = styled.li`
  position: relative;
  padding-left: 16px;
  font-size: 13.8px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 8px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.accent_cyan},
      ${({ theme }) => theme.primary}
    );
  }

  @media (max-width: 640px) {
    font-size: 13px;
    line-height: 1.55;
    padding-left: 14px;
  }
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.divider};
`;

const SkillPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  flex: 1;
  min-width: 220px;
`;

const SkillPill = styled.span`
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 7px;
  color: ${({ theme }) => theme.primary_text};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary_hover_bg};
    border-color: ${({ theme }) => theme.primary_hover_border};
    transform: translateY(-1px);
  }

  @media (max-width: 640px) {
    font-size: 11.5px;
    padding: 3px 9px;
  }
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  flex-shrink: 0;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
  transition: all 0.22s ease;

  ${({ $variant, theme }) =>
    $variant === "primary"
      ? `
    color: #fff;
    background: linear-gradient(135deg, ${
      theme.isDark ? "#854ce6, #0891b2" : "#7c3aed, #0891b2"
    });
    box-shadow: 0 4px 14px rgba(124, 58, 237, 0.28);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 22px rgba(124, 58, 237, 0.38);
      filter: brightness(1.06);
    }
  `
      : `
    color: ${theme.text_primary};
    background: ${theme.surface_subtle};
    border: 1px solid ${theme.border_subtle};

    &:hover {
      background: ${theme.primary_soft};
      border-color: ${theme.primary_border};
      color: ${theme.primary_text};
      transform: translateY(-1px);
    }
  `}
`;

const parseBullets = (desc) => {
  if (!desc) return [];
  return desc
    .split("\n")
    .map((line) => line.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);
};

const ExperienceCard = ({ experience }) => {
  const bullets = parseBullets(experience?.desc);

  return (
    <Card>
      <Header>
        <Identity>
          <LogoBox>
            <Image
              src={experience.img}
              alt={experience.company}
              loading="eager"
              decoding="async"
            />
          </LogoBox>
          <TitleBlock>
            <Role>{experience.role}</Role>
            <CompanyRow>
              <FaBuilding />
              <span>{experience.company}</span>
            </CompanyRow>
          </TitleBlock>
        </Identity>
        {experience.date && (
          <DateBadge>
            <FaCalendarAlt />
            <span>{experience.date}</span>
          </DateBadge>
        )}
      </Header>

      {bullets.length > 0 && (
        <>
          <Divider />
          <BulletList>
            {bullets.map((point, index) => (
              <BulletItem key={index}>{point}</BulletItem>
            ))}
          </BulletList>
        </>
      )}

      {(experience?.skills?.length > 0 || experience.live || experience.doc) && (
        <BottomRow>
          {experience?.skills?.length > 0 && (
            <SkillPills>
              {experience.skills.map((skill, index) => (
                <SkillPill key={index}>{skill}</SkillPill>
              ))}
            </SkillPills>
          )}
          {(experience.live || experience.doc) && (
            <ActionGroup>
              {experience.live && (
                <ActionLink
                  href={experience.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  $variant="primary"
                >
                  <FaExternalLinkAlt size={10} />
                  Live Project
                </ActionLink>
              )}
              {experience.doc && (
                <ActionLink
                  href={experience.doc}
                  target="_blank"
                  rel="noopener noreferrer"
                  $variant="secondary"
                >
                  <FaFileAlt size={11} />
                  Certificate
                </ActionLink>
              )}
            </ActionGroup>
          )}
        </BottomRow>
      )}
    </Card>
  );
};

export default ExperienceCard;
