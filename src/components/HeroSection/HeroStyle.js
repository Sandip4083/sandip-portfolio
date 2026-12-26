import styled, { keyframes } from "styled-components";

/* ── Animations ── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const colorShift = keyframes`
  0%   { background-position: 0%   50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0%   50%; }
`;

const pulseDot = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
  50%      { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
`;

/* ── Layout ── */
export const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 28px 40px 80px;
  background:
    radial-gradient(
      ellipse 80% 60% at 50% -10%,
      ${({ theme }) => theme.hero_glow_1} 0%,
      transparent 70%
    ),
    radial-gradient(
      ellipse 60% 40% at 100% 60%,
      ${({ theme }) => theme.hero_glow_2} 0%,
      transparent 60%
    ),
    ${({ theme }) => theme.bg};
  overflow: hidden;
  transition: background-color 0.3s ease;

  /* decorative elements */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background:
      radial-gradient(
        circle at 20% 30%,
        ${({ theme }) => theme.hero_glow_1} 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 80%,
        ${({ theme }) => theme.hero_glow_2} 0%,
        transparent 50%
      );
    opacity: 0.55;
    pointer-events: none;
  }

  @media (max-width: 960px) {
    padding: 10px 24px 60px;
  }
  @media (max-width: 640px) {
    padding: 8px 20px 48px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  gap: 60px;
  z-index: 1;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 40px;
    text-align: center;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 600px;

  @media (max-width: 960px) {
    order: 2;
    align-items: center;
    max-width: 100%;
  }
`;

export const HeroRightContainer = styled.div`
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 960px) {
    order: 1;
  }
`;

/* ── Image (Recruiter-friendly rounded studio portrait) ── */
export const ImgWrapper = styled.div`
  position: relative;
  width: clamp(250px, 26vw, 330px);
  height: clamp(290px, 30vw, 385px);
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeUp} 0.6s ease-out 0.15s both;

  /* Subtle offset architectural accent frame */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    transform: translate(14px, 14px);
    border-radius: 28px;
    border: 1.5px solid
      ${({ theme }) =>
        theme.isDark ? "rgba(133, 76, 230, 0.45)" : "rgba(124, 58, 237, 0.28)"};
    background: ${({ theme }) =>
      theme.isDark
        ? "linear-gradient(135deg, rgba(133, 76, 230, 0.12), rgba(0, 245, 255, 0.06))"
        : "linear-gradient(135deg, rgba(124, 58, 237, 0.07), rgba(8, 145, 178, 0.06))"};
    z-index: 0;
    transition: transform 0.35s ease, border-color 0.35s ease;
  }

  &:hover::before {
    transform: translate(9px, 9px);
    border-color: ${({ theme }) =>
      theme.isDark ? "rgba(0, 245, 255, 0.5)" : "rgba(8, 145, 178, 0.42)"};
  }

  @media (max-width: 960px) {
    width: clamp(220px, 44vw, 280px);
    height: clamp(255px, 51vw, 325px);
    margin-bottom: 12px;
  }

  @media (max-width: 640px) {
    &::before {
      transform: translate(10px, 10px);
    }
  }
`;

export const ImgInner = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  padding: 8px;
  border-radius: 28px;
  background: ${({ theme }) => (theme.isDark ? "#131325" : "#ffffff")};
  border: 1px solid
    ${({ theme }) =>
      theme.isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.09)"};
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(133, 76, 230, 0.16)"
      : "0 20px 50px rgba(15, 23, 42, 0.12), 0 4px 14px rgba(15, 23, 42, 0.06)"};
  overflow: hidden;
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease,
    background 0.3s ease,
    border-color 0.3s ease;

  ${ImgWrapper}:hover & {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) =>
      theme.isDark
        ? "0 30px 70px rgba(0, 0, 0, 0.65), 0 0 48px rgba(133, 76, 230, 0.24)"
        : "0 26px 60px rgba(15, 23, 42, 0.16), 0 8px 20px rgba(124, 58, 237, 0.1)"};
  }
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 21px;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition:
    transform 0.5s ease,
    filter 0.35s ease;

  ${ImgWrapper}:hover & {
    transform: scale(1.03);
    filter: brightness(1.03);
  }
`;

export const StatusPill = styled.div`
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 100px;
  white-space: nowrap;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) =>
    theme.isDark ? "rgba(17, 17, 32, 0.94)" : "rgba(255, 255, 255, 0.96)"};
  border: 1px solid
    ${({ theme }) =>
      theme.isDark ? "rgba(16, 185, 129, 0.35)" : "rgba(16, 185, 129, 0.3)"};
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 8px 24px rgba(0, 0, 0, 0.45)"
      : "0 8px 24px rgba(15, 23, 42, 0.12)"};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease;

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10b981;
    animation: ${pulseDot} 2.2s ease-in-out infinite;
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    font-size: 11.5px;
    padding: 6px 14px;
    bottom: -12px;
  }
`;

/* GlowDot — kept for export compatibility but no longer used */
export const GlowDot = styled.div`
  display: none;
`;

/* ── Text content ── */
export const GreetingTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.primary_soft};
  border: 1.5px solid ${({ theme }) => theme.primary_border};
  border-radius: 100px;
  padding: 7px 18px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary_text};
  width: fit-content;
  animation: ${fadeUp} 0.5s ease-out both;
  letter-spacing: 0.3px;

  &::before {
    content: "👋";
    font-size: 16px;
  }

  @media (max-width: 640px) {
    font-size: 13px;
    padding: 6px 14px;
  }
`;

export const Title = styled.h1`
  font-weight: 800;
  font-size: clamp(36px, 4.5vw, 54px);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.15;
  margin: 0;
  animation: ${fadeUp} 0.5s ease-out 0.1s both;
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.5px;
`;

export const NameHighlight = styled.span`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent_cyan} 0%,
    ${({ theme }) => theme.primary} 50%,
    ${({ theme }) => theme.accent_pink} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: clamp(18px, 2.2vw, 24px);
  display: flex;
  gap: 10px;
  color: ${({ theme }) => theme.text_primary};
  align-items: center;
  animation: ${fadeUp} 0.5s ease-out 0.2s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
  @media (max-width: 640px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const Span = styled.span`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent_cyan},
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.accent_pink},
    ${({ theme }) => theme.accent_cyan}
  );
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${colorShift} 5s ease infinite;
  font-weight: 700;
`;

export const SubTitle = styled.p`
  font-size: clamp(14px, 1.1vw, 16px);
  line-height: 1.75;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 520px;
  animation: ${fadeUp} 0.5s ease-out 0.3s both;

  @media (max-width: 960px) {
    text-align: center;
    max-width: 500px;
  }
`;

/* ── Stats ── */
export const StatsRow = styled.div`
  display: flex;
  gap: 0;
  margin: 4px 0 8px;
  animation: ${fadeUp} 0.5s ease-out 0.4s both;
  background: ${({ theme }) => (theme.isDark ? "rgba(255, 255, 255, 0.03)" : theme.card)};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  border-radius: 16px;
  width: fit-content;
  max-width: 100%;
  overflow: hidden;
  box-shadow: ${({ theme }) => (theme.isDark ? "none" : theme.shadow_card)};

  @media (max-width: 960px) {
    align-self: center;
  }
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 14px 28px;
  position: relative;

  @media (max-width: 400px) {
    padding: 10px 14px;
  }

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 20%;
    height: 60%;
    width: 1px;
    background: ${({ theme }) => theme.border_subtle};
  }

  .number {
    font-size: 26px;
    font-weight: 800;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.accent_cyan},
      ${({ theme }) => theme.primary}
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: "Space Grotesk", sans-serif;
    line-height: 1;
  }

  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.text_secondary};
    font-weight: 500;
    letter-spacing: 0.3px;
  }

  @media (max-width: 640px) {
    padding: 12px 20px;
    .number {
      font-size: 22px;
    }
    .label {
      font-size: 11px;
    }
  }
`;

/* ── Buttons ── */
export const ButtonGroup = styled.div`
  display: flex;
  gap: 14px;
  align-items: center;
  animation: ${fadeUp} 0.5s ease-out 0.5s both;

  @media (max-width: 640px) {
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }
`;

export const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  text-decoration: none;
  padding: 13px 28px;
  color: ${({ theme }) => theme.button_text};
  background: linear-gradient(
    135deg,
    ${({ theme }) => (theme.isDark ? "#00f5ff, #854ce6" : "#0891b2, #7c3aed")}
  );
  border-radius: 12px;
  font-size: 15px;
  font-weight: 700;
  transition: all 0.25s ease;
  box-shadow: 0 4px 20px rgba(133, 76, 230, 0.32);
  letter-spacing: 0.2px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(133, 76, 230, 0.45);
    filter: brightness(1.05);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 640px) {
    width: 100%;
    padding: 13px 24px;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  text-decoration: none;
  padding: 13px 28px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.surface_subtle};
  border: 1.5px solid ${({ theme }) => theme.border_strong};
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.25s ease;
  letter-spacing: 0.2px;

  &:hover {
    background: ${({ theme }) => theme.surface_hover};
    border-color: ${({ theme }) => theme.primary_border};
    transform: translateY(-2px);
  }

  @media (max-width: 640px) {
    width: 100%;
    padding: 13px 24px;
  }
`;

/* ── Social Icons ── */
export const SocialLinks = styled.div`
  display: flex;
  gap: 10px;
  animation: ${fadeUp} 0.5s ease-out 0.6s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const SocialIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  background: ${({ theme }) => theme.surface_subtle};
  border: 1.5px solid ${({ theme }) => theme.border_subtle};
  border-radius: 10px;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 18px;
  transition: all 0.25s ease;

  &:hover {
    background: ${({ theme }) => theme.primary_soft};
    border-color: ${({ theme }) => theme.primary_hover_border};
    color: ${({ theme }) => theme.primary_text};
    transform: translateY(-3px);
    box-shadow: 0 4px 16px rgba(133, 76, 230, 0.22);
  }

  @media (max-width: 640px) {
    width: 40px;
    height: 40px;
    font-size: 17px;
  }
`;

/* ── Tech Marquee Strip ── */
const scrollMarquee = keyframes`
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

export const MarqueeSection = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
  padding: 26px 0;
  background-color: ${({ theme }) => theme.bg};
  background-image: radial-gradient(
    ${({ theme }) =>
      theme.isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)"}
      1px,
    transparent 1px
  );
  background-size: 26px 26px;
  border-top: 1px solid ${({ theme }) => theme.divider};
  border-bottom: 1px solid ${({ theme }) => theme.divider};
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    #000 10%,
    #000 90%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    #000 10%,
    #000 90%,
    transparent 100%
  );
  transition: background-color 0.3s ease, border-color 0.3s ease;

  &:hover .marquee-track {
    animation-play-state: paused;
  }

  @media (max-width: 640px) {
    padding: 20px 0;
  }
`;

export const MarqueeTrack = styled.div`
  display: flex;
  width: max-content;
  animation: ${scrollMarquee} 26s linear infinite;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const MarqueeGroup = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 56px;
  padding-right: 56px;

  @media (max-width: 640px) {
    gap: 36px;
    padding-right: 36px;
  }
`;

export const MarqueeItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: 0.2px;
  color: ${({ theme }) =>
    theme.isDark ? "rgba(226, 232, 240, 0.58)" : "rgba(51, 65, 85, 0.72)"};
  white-space: nowrap;
  user-select: none;
  transition: color 0.25s ease, transform 0.25s ease;
  cursor: default;

  svg {
    font-size: 24px;
    flex-shrink: 0;
    transition: color 0.25s ease, transform 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    transform: translateY(-1px);

    svg {
      color: ${({ $color }) => $color};
      transform: scale(1.1);
    }
  }

  @media (max-width: 640px) {
    font-size: 15px;
    gap: 8px;

    svg {
      font-size: 20px;
    }
  }
`;
