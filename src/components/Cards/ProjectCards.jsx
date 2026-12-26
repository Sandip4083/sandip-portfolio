import styled from "styled-components";
import { FaExternalLinkAlt, FaBookOpen, FaCalendarAlt } from "react-icons/fa";

/* ── Category colors from theme ── */
const getColor = (cat, theme) => {
  if (cat === "Machine Learning") return theme.cat_ml;
  if (cat === "mobile app") return theme.cat_mobile;
  if (cat === "AI Game") return theme.cat_game;
  return theme.cat_web;
};

const getCategoryLabel = (cat) => {
  if (cat === "web app") return "Web";
  if (cat === "mobile app") return "Mobile";
  if (cat === "Machine Learning") return "ML/AI";
  if (cat === "AI Game") return "Game";
  return cat;
};

/* ── Fixed-height slot keeps grid rows stable when a card enlarges ── */
const CardSlot = styled.div`
  position: relative;
  width: 100%;
  height: 338px;
  z-index: 1;
  --pc-text: ${({ theme }) => (theme.isDark ? "#F2F3F4" : "#0f172a")};
  --pc-text-sec: ${({ theme }) => (theme.isDark ? "#a5a9c0" : "#334155")};
  --pc-border-hover: ${({ theme }) =>
    theme.isDark ? "rgba(133, 76, 230, 0.45)" : "rgba(124, 58, 237, 0.35)"};
  --pc-shadow-hover: ${({ theme }) =>
    theme.isDark
      ? "0 24px 54px rgba(0, 0, 0, 0.72), 0 0 28px rgba(133, 76, 230, 0.22)"
      : "0 22px 50px rgba(15, 23, 42, 0.18), 0 4px 14px rgba(124, 58, 237, 0.12)"};

  &:hover,
  &:focus-within {
    z-index: 30;
  }

  @media (max-width: 520px) {
    height: auto;
    min-height: 338px;
  }
`;

/* ── Enlarging Card ── */
const Card = styled.article`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  min-height: 100%;
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border_subtle};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 4px 18px rgba(0, 0, 0, 0.35)"
      : "0 4px 16px rgba(15, 23, 42, 0.05)"};
  transition:
    top 0.26s ease,
    left 0.26s ease,
    right 0.26s ease,
    box-shadow 0.26s ease,
    border-color 0.26s ease,
    background 0.3s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    top: -10px;
    left: -12px;
    right: -12px;
    min-height: calc(100% + 10px);
    border-color: var(--pc-border-hover);
    box-shadow: var(--pc-shadow-hover);
  }

  @media (max-width: 520px) {
    position: relative;

    ${CardSlot}:hover &,
    ${CardSlot}:focus-within & {
      top: 0;
      left: 0;
      right: 0;
    }
  }
`;

/* ── Compact Image Header ── */
const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 136px;
  overflow: hidden;
  background: ${({ theme, $isLogo }) =>
    $isLogo ? (theme.isDark ? "#0d0d1c" : "#ffffff") : theme.image_bg};
  border-bottom: 1px solid ${({ theme }) => theme.divider};
  flex-shrink: 0;
  transition:
    height 0.26s ease,
    background 0.3s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    height: 152px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: ${({ $isLogo }) => ($isLogo ? "contain" : "cover")};
  object-position: center;
  padding: ${({ $isLogo }) => ($isLogo ? "10px 14px" : "0")};
  display: block;
  box-sizing: border-box;
  transition: transform 0.36s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    transform: scale(1.04);
  }
`;

const BadgeRow = styled.div`
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
  pointer-events: none;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2.5px 8px;
  border-radius: 100px;
  font-size: 10px;
  font-weight: 700;
  backdrop-filter: blur(8px);
  background: ${({ theme }) =>
    theme.isDark ? "rgba(10, 10, 20, 0.88)" : "rgba(255, 255, 255, 0.94)"};
  border: 1px solid ${({ theme }) => theme.accent_emerald_border};
  color: ${({ theme }) => (theme.isDark ? "#34d399" : "#047857")};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);

  &::before {
    content: "";
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${({ theme }) => (theme.isDark ? "#34d399" : "#10b981")};
  }
`;

const CategoryBadge = styled.span`
  margin-left: auto;
  padding: 2.5px 8px;
  border-radius: 100px;
  font-size: 9.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  backdrop-filter: blur(8px);
  color: ${({ $cat, theme }) => getColor($cat, theme).color};
  background: ${({ theme }) =>
    theme.isDark ? "rgba(10, 10, 20, 0.88)" : "rgba(255, 255, 255, 0.94)"};
  border: 1px solid ${({ $cat, theme }) => getColor($cat, theme).border};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

/* ── Card Body ── */
const CardBody = styled.div`
  padding: 13px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  transition: padding 0.26s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    padding: 15px 16px 16px;
    gap: 10px;
  }
`;

const Title = styled.h3`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
  font-family: "Space Grotesk", "Inter", sans-serif;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: font-size 0.22s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    font-size: 15px;
    -webkit-line-clamp: unset;
    display: block;
    overflow: visible;
  }
`;

const DateRow = styled.div`
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: -4px;

  svg {
    font-size: 9.5px;
    opacity: 0.8;
  }
`;

const Description = styled.p`
  font-size: 12.2px;
  line-height: 1.5;
  color: var(--pc-text-sec);
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 1;
  transition: font-size 0.22s ease;

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    font-size: 12.8px;
    line-height: 1.6;
    color: var(--pc-text);
    -webkit-line-clamp: unset;
    display: block;
    overflow: visible;
    opacity: 1;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  margin-top: 2px;

  .extra-tag {
    display: none;
  }

  .more-tag {
    display: inline-flex;
  }

  ${CardSlot}:hover &,
  ${CardSlot}:focus-within & {
    flex-wrap: wrap;
    overflow: visible;
    gap: 5px;

    .extra-tag {
      display: inline-flex;
    }

    .more-tag {
      display: none;
    }
  }
`;

const Tag = styled.span`
  display: inline-flex;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 5px;
  white-space: nowrap;
  flex-shrink: 0;
  color: ${({ $cat, theme }) => getColor($cat, theme).color};
  background: ${({ $cat, theme }) => getColor($cat, theme).bg};
  border: 1px solid ${({ $cat, theme }) => getColor($cat, theme).border};
`;

const MoreTag = styled.span`
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 5px;
  white-space: nowrap;
  color: ${({ theme }) => theme.text_muted};
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
`;

/* ── Uniform Bottom Footer ── */
const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.divider};
`;

const FooterBtn = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;

  ${({ $variant, theme }) =>
    $variant === "live"
      ? `
    background: linear-gradient(135deg, ${
      theme.isDark ? "#854ce6, #0891b2" : "#7c3aed, #0891b2"
    });
    color: #fff;
    border: none;
    &:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }
  `
      : `
    background: ${theme.about_btn_bg};
    color: ${theme.about_btn_color};
    border: 1px solid ${theme.about_btn_border};
    &:hover {
      background: ${theme.primary_soft};
      border-color: ${theme.primary_border};
      color: ${theme.primary_text};
    }
  `}
`;

const cleanTitle = (t) => (t || "").replace(/\s+/g, " ").trim();

const ProjectCards = ({ project }) => {
  const hasAbout = !!(project.About || project.github);
  const hasLive = !!(project.Live || project.webapp);
  const aboutUrl = project.About || project.github;
  const liveUrl = project.Live || project.webapp;
  const title = cleanTitle(project.title);
  const allTags = project.tags || [];
  const extraCount = Math.max(0, allTags.length - 3);

  return (
    <CardSlot>
      <Card>
        <ImageWrapper $isLogo={project.isLogo}>
          <Image
            src={project.image}
            alt={title}
            $isLogo={project.isLogo}
            loading="eager"
            decoding="async"
          />
          <BadgeRow>
            {hasLive && <StatusBadge>Live</StatusBadge>}
            <CategoryBadge $cat={project.category}>
              {getCategoryLabel(project.category)}
            </CategoryBadge>
          </BadgeRow>
        </ImageWrapper>

        <CardBody>
          <Title>{title}</Title>
          <DateRow>
            <FaCalendarAlt />
            <span>{project.date}</span>
          </DateRow>
          <Description>{project.description}</Description>

          {allTags.length > 0 && (
            <Tags>
              {allTags.map((tag, i) => (
                <Tag
                  key={i}
                  $cat={project.category}
                  className={i >= 3 ? "extra-tag" : undefined}
                >
                  {tag}
                </Tag>
              ))}
              {extraCount > 0 && (
                <MoreTag className="more-tag">+{extraCount}</MoreTag>
              )}
            </Tags>
          )}

          <Footer>
            {hasAbout && (
              <FooterBtn
                href={aboutUrl}
                target="_blank"
                rel="noopener noreferrer"
                $variant="about"
              >
                <FaBookOpen size={10} /> About
              </FooterBtn>
            )}
            {hasLive && (
              <FooterBtn
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                $variant="live"
              >
                <FaExternalLinkAlt size={9.5} /> Live
              </FooterBtn>
            )}
          </Footer>
        </CardBody>
      </Card>
    </CardSlot>
  );
};

export default ProjectCards;
