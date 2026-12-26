import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import styled, { keyframes } from "styled-components";
import { Bio } from "../../data/constants";

const shimmer = keyframes`
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const FooterContainer = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.footer_bg};
  position: relative;
  overflow: hidden;
  transition: background 0.3s ease;

  /* Crisp subtle accent hairline at top */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      ${({ theme }) => theme.accent_cyan} 25%,
      ${({ theme }) => theme.primary} 55%,
      ${({ theme }) => theme.accent_pink} 80%,
      transparent 100%
    );
  }
`;

const FooterInner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 48px 24px 0;
  position: relative;
  z-index: 1;

  @media (max-width: 640px) {
    padding: 40px 20px 0;
  }
`;

const TopSection = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.05fr;
  gap: 44px;
  padding-bottom: 36px;
  border-bottom: 1px solid ${({ theme }) => theme.divider};

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 28px;
    text-align: center;
  }
`;

const BrandCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: 900px) {
    grid-column: 1 / -1;
  }

  @media (max-width: 640px) {
    align-items: center;
  }
`;

const Logo = styled.h2`
  font-weight: 800;
  font-size: 24px;
  width: fit-content;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent_cyan},
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.accent_pink}
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${shimmer} 5s ease infinite;
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.3px;
  margin: 0;
`;

const Tagline = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.65;
  max-width: 320px;
  margin: 0;
`;

const SocialRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;

  @media (max-width: 640px) {
    justify-content: center;
  }
`;

const SocialIcon = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  border-radius: 10px;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ $hoverColor, theme }) =>
      $hoverColor === "#fff" && !theme.isDark
        ? theme.text_primary
        : $hoverColor || theme.primary_text};
    border-color: ${({ $hoverColor, theme }) =>
      $hoverColor === "#fff" && !theme.isDark
        ? theme.border_strong
        : $hoverColor || theme.primary_border};
    transform: translateY(-2px);
    box-shadow: 0 6px 16px
      ${({ $hoverColor, theme }) =>
        $hoverColor === "#fff" && !theme.isDark
          ? "rgba(15, 23, 42, 0.12)"
          : $hoverColor
            ? `${$hoverColor}28`
            : "rgba(124, 58, 237, 0.2)"};
  }
`;

const Col = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 640px) {
    align-items: center;
  }
`;

const ColTitle = styled.div`
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.text_primary};
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "";
    width: 3px;
    height: 13px;
    border-radius: 2px;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.accent_cyan},
      ${({ theme }) => theme.primary}
    );
  }

  @media (max-width: 640px) {
    &::before {
      display: none;
    }
  }
`;

const NavGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 24px;

  @media (max-width: 640px) {
    justify-items: center;
  }
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  text-decoration: none;
  font-size: 13.8px;
  font-weight: 500;
  transition: color 0.2s ease, transform 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: fit-content;
  max-width: 100%;
  word-break: break-word;

  &:hover {
    color: ${({ theme }) => theme.accent_cyan};
    transform: translateX(3px);
  }

  @media (max-width: 640px) {
    &:hover {
      transform: none;
    }
  }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;

  @media (max-width: 640px) {
    align-items: center;
  }
`;

const CtaLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: fit-content;
  max-width: 100%;
  word-break: break-word;
  margin-top: 4px;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(
    135deg,
    ${({ theme }) => (theme.isDark ? "#854ce6, #0891b2" : "#7c3aed, #0891b2")}
  );
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.26);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(124, 58, 237, 0.36);
    filter: brightness(1.06);
  }
`;

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  gap: 14px;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: 12.8px;
  color: ${({ theme }) => theme.text_subtle};
  margin: 0;

  span {
    color: ${({ theme }) => theme.text_secondary};
    font-weight: 600;
  }
`;

const BuiltWith = styled.div`
  font-size: 12.5px;
  color: ${({ theme }) => theme.text_subtle};
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    color: ${({ theme }) => theme.accent_pink};
    font-size: 13px;
  }
`;

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: Bio.github,
    hoverColor: "#fff",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: Bio.linkedin,
    hoverColor: "#0a66c2",
    icon: LinkedInIcon,
  },
  {
    label: "Twitter",
    href: Bio.twitter,
    hoverColor: "#1da1f2",
    icon: TwitterIcon,
  },
  {
    label: "Instagram",
    href: Bio.insta,
    hoverColor: "#e1306c",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: Bio.facebook,
    hoverColor: "#1877f2",
    icon: FacebookIcon,
  },
];

function Footer() {
  return (
    <FooterContainer>
      <FooterInner>
        <TopSection>
          {/* Brand + Single Home for Social Icons */}
          <BrandCol>
            <Logo>{Bio.name}</Logo>
            <Tagline>
              Full-Stack (MERN) Developer crafting clean, responsive web and
              mobile applications.
            </Tagline>
            <SocialRow>
              {SOCIALS.map(({ label, href, hoverColor, icon: Icon }) => (
                <SocialIcon
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  $hoverColor={hoverColor}
                >
                  <Icon style={{ fontSize: 18 }} />
                </SocialIcon>
              ))}
            </SocialRow>
          </BrandCol>

          {/* Compact 2-Column Section Navigation */}
          <Col>
            <ColTitle>Explore</ColTitle>
            <NavGrid>
              {NAV_LINKS.map(({ label, href }) => (
                <NavLink key={href} href={href}>
                  {label}
                </NavLink>
              ))}
            </NavGrid>
          </Col>

          {/* Direct Actions (No Duplicate Social Links) */}
          <Col>
            <ColTitle>Get in Touch</ColTitle>
            <ContactList>
              {Bio.email && (
                <NavLink href={`mailto:${Bio.email}`}>
                  <EmailOutlinedIcon style={{ fontSize: 16 }} />
                  {Bio.email}
                </NavLink>
              )}
              <NavLink
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <DescriptionOutlinedIcon style={{ fontSize: 16 }} />
                View Resume
              </NavLink>
              <CtaLink href="#contact">
                Let's Talk
                <ArrowForwardRoundedIcon style={{ fontSize: 15 }} />
              </CtaLink>
            </ContactList>
          </Col>
        </TopSection>

        <BottomBar>
          <Copyright>
            © {new Date().getFullYear()} <span>{Bio.name}</span> · All Rights
            Reserved
          </Copyright>
          <BuiltWith>
            Built with <span>❤</span> using React
          </BuiltWith>
        </BottomBar>
      </FooterInner>
    </FooterContainer>
  );
}

export default Footer;
