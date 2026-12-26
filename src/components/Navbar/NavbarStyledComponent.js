import { Link as LinkR } from "react-router-dom";
import styled, { keyframes } from "styled-components";

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-100%); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Nav = styled.div`
  background: ${({ theme }) => theme.nav_bg};
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  height: 72px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  border-bottom: 1px solid ${({ theme }) => theme.primary_border};
  box-shadow: ${({ theme }) => theme.shadow_nav};
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  animation: ${slideDown} 0.5s ease-out;

  @media (max-width: 900px) {
    height: 64px;
  }
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  z-index: 1;
  width: 100%;
  padding: 0 32px;
  max-width: 1300px;

  @media (max-width: 640px) {
    padding: 0 20px;
  }
`;

export const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: opacity 0.2s ease;
  flex-shrink: 0;

  &:hover {
    opacity: 0.85;
  }
`;

export const Span = styled.div`
  padding: 0 4px;
  font-weight: 800;
  font-size: 20px;
  font-family: "Space Grotesk", sans-serif;
  letter-spacing: 0.5px;
  background: linear-gradient(135deg, #00f5ff, #854ce6, #ff006e);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${gradientShift} 4s ease infinite;

  @media (max-width: 640px) {
    font-size: 17px;
  }
`;

export const NavItems = styled.ul`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0;
  list-style: none;

  @media screen and (max-width: 900px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: color 0.2s ease;
  text-decoration: none;
  position: relative;
  padding: 6px 14px;
  border-radius: 8px;
  white-space: nowrap;

  @media screen and (max-width: 1080px) {
    padding: 6px 10px;
    font-size: 0.88rem;
  }

  &::after {
    content: "";
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 2px;
    left: 50%;
    background: linear-gradient(90deg, #00f5ff, #854ce6);
    transition: all 0.25s ease;
    transform: translateX(-50%);
    border-radius: 2px;
  }

  &:hover {
    color: ${({ theme }) => theme.accent_cyan};
    background: ${({ theme }) => theme.accent_cyan_soft};
  }

  &:hover::after {
    width: 60%;
  }

  &.active {
    color: ${({ theme }) => theme.accent_cyan};
    background: ${({ theme }) => theme.accent_cyan_soft};

    &::after {
      width: 60%;
    }
  }
`;

export const GitHubButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  border: 1.5px solid ${({ theme }) => theme.primary_hover_border};
  background: ${({ theme }) => theme.primary_soft};
  border-radius: 10px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.25s ease;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.primary_hover_bg};
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => (theme.isDark ? "#fff" : theme.primary_text)};
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(133, 76, 230, 0.25);
  }

  @media screen and (max-width: 768px) {
    font-size: 13px;
    padding: 8px 14px;
  }
`;

export const ThemeToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  border-radius: 10px;
  border: 1.5px solid ${({ theme }) => theme.border_subtle};
  background: ${({ theme }) => theme.surface_subtle};
  color: ${({ theme }) => (theme.isDark ? "#fbbf24" : "#6d28d9")};
  font-size: 16px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.25s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.isDark ? "rgba(251, 191, 36, 0.14)" : "rgba(124, 58, 237, 0.12)"};
    border-color: ${({ theme }) =>
      theme.isDark ? "rgba(251, 191, 36, 0.45)" : "rgba(124, 58, 237, 0.4)"};
    transform: translateY(-1px) rotate(12deg);
    box-shadow: 0 4px 16px
      ${({ theme }) =>
        theme.isDark ? "rgba(251, 191, 36, 0.18)" : "rgba(124, 58, 237, 0.18)"};
  }

  &:active {
    transform: scale(0.95);
  }

  @media screen and (max-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 15px;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  min-width: 170px;

  @media screen and (max-width: 900px) {
    display: none;
  }
`;

export const MobileActions = styled.div`
  display: none;
  align-items: center;
  gap: 8px;

  @media screen and (max-width: 900px) {
    display: flex;
  }
`;

export const MobileIcon = styled.div`
  display: none;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: #854ce6;
    background: rgba(133, 76, 230, 0.1);
  }

  @media screen and (max-width: 900px) {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
  }
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  width: 100%;
  padding: 16px 0 24px 0;
  background: ${({ theme }) => theme.mobile_menu_bg};
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid ${({ theme }) => theme.primary_border};
  box-shadow: 0 20px 40px
    ${({ theme }) =>
      theme.isDark ? "rgba(0, 0, 0, 0.5)" : "rgba(15, 23, 42, 0.12)"};
  z-index: 99;
  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-110%)"};
  opacity: ${({ $isOpen }) => ($isOpen ? "1" : "0")};
  pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
  transition:
    transform 0.3s ease,
    opacity 0.3s ease,
    background 0.3s ease;
`;

export const MobileLink = styled.a`
  width: 100%;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  font-size: 17px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  padding: 14px 32px;
  border-bottom: 1px solid ${({ theme }) => theme.divider};

  &:hover {
    color: ${({ theme }) => theme.accent_cyan};
    background: ${({ theme }) => theme.accent_cyan_soft};
    padding-left: 40px;
  }

  &.active {
    color: ${({ theme }) => theme.accent_cyan};
  }
`;

export const MobileNavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 8px 32px 16px 32px;
  border-bottom: 1px solid ${({ theme }) => theme.divider};
  width: 100%;
`;

/* Legacy exports for compatibility */
export const MobileMenuItems = styled.ul``;
export const MobileMenuLink = styled(LinkR)``;
export const MobileMenuButton = styled.a``;
