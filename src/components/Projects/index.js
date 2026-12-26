import { useState } from "react";
import styled from "styled-components";
import { projects } from "../../data/constants";
import ProjectCard from "../Cards/ProjectCards";

const Container = styled.div`
  background: ${({ theme }) => theme.bg};
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 80px 24px 100px;
  overflow: hidden;
  transition: background-color 0.3s ease;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: min(700px, 90%);
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(133, 76, 230, 0.45),
      transparent
    );
  }

  @media (max-width: 960px) {
    padding: 60px 20px 80px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1180px;
  gap: 14px;
  z-index: 1;
`;

const SectionLabel = styled.div`
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.accent_purple};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};
  padding: 5px 18px;
  border-radius: 100px;
  align-self: flex-start;

  @media (max-width: 900px) {
    align-self: center;
  }
`;

const Title = styled.h2`
  font-size: clamp(32px, 4vw, 44px);
  text-align: left;
  align-self: flex-start;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  letter-spacing: -0.6px;
  margin: 0;
  line-height: 1.15;

  span {
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.accent_purple} 0%,
      ${({ theme }) => theme.accent_pink} 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 900px) {
    text-align: center;
    align-self: center;
  }

  @media (max-width: 640px) {
    font-size: clamp(26px, 7vw, 36px);
  }
`;

const Desc = styled.p`
  font-size: 15.5px;
  text-align: left;
  align-self: flex-start;
  max-width: 560px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.65;
  margin: 0;

  @media (max-width: 900px) {
    text-align: center;
    align-self: center;
  }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
  align-self: flex-start;
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  border-radius: 14px;
  padding: 5px;

  @media (max-width: 900px) {
    align-self: center;
  }
`;

const FilterBtn = styled.button`
  border: none;
  outline: none;
  background: ${({ active }) =>
    active ? "linear-gradient(135deg, #854ce6, #c026d3)" : "transparent"};
  padding: 8px 18px;
  border-radius: 10px;
  cursor: pointer;
  color: ${({ active, theme }) => (active ? "#fff" : theme.text_secondary)};
  font-weight: ${({ active }) => (active ? "700" : "500")};
  font-size: 13.5px;
  transition: all 0.2s ease;
  white-space: nowrap;
  box-shadow: ${({ active }) =>
    active ? "0 4px 14px rgba(133, 76, 230, 0.35)" : "none"};

  &:hover {
    color: ${({ active, theme }) => (active ? "#fff" : theme.text_primary)};
    background: ${({ active, theme }) =>
      active
        ? "linear-gradient(135deg, #854ce6, #c026d3)"
        : theme.primary_soft};
  }

  @media (max-width: 640px) {
    padding: 7px 13px;
    font-size: 12.5px;
    border-radius: 8px;
  }
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: 18px;
  margin-top: 24px;
  width: 100%;

  @media (max-width: 1120px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const BottomCTA = styled.div`
  margin-top: 52px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
`;

const CTAText = styled.p`
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_secondary};
`;

const CTABtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  border-radius: 12px;
  background: ${({ theme }) => theme.primary_soft};
  border: 1.5px solid ${({ theme }) => theme.primary_border};
  color: ${({ theme }) => theme.primary_text};
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.22s ease;

  &:hover {
    background: ${({ theme }) => theme.primary_hover_bg};
    border-color: ${({ theme }) => theme.primary_hover_border};
    color: ${({ theme }) => (theme.isDark ? "#fff" : theme.primary_text)};
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(133, 76, 230, 0.25);
  }
`;

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Web Apps", value: "web app" },
  { label: "Mobile", value: "mobile app" },
  { label: "ML / AI", value: "Machine Learning" },
  { label: "AI Games", value: "AI Game" },
];

const Projects = () => {
  const [toggle, setToggle] = useState("all");

  const visibleFilters = FILTERS.filter(
    ({ value }) => value === "all" || projects.some((p) => p.category === value)
  );

  const filtered =
    toggle === "all" ? projects : projects.filter((p) => p.category === toggle);

  return (
    <Container id="projects">
      <Wrapper>
        <SectionLabel>Portfolio</SectionLabel>
        <Title>
          My Work &amp; <span>Projects</span>
        </Title>
        <Desc>
          A curated showcase of what I've built — from web apps and mobile apps
          to AI &amp; ML projects.
        </Desc>

        <FilterBar>
          {visibleFilters.map(({ label, value }) => (
            <FilterBtn
              key={value}
              active={toggle === value}
              onClick={() => setToggle(value)}
            >
              {label}
            </FilterBtn>
          ))}
        </FilterBar>

        <CardContainer>
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </CardContainer>

        <BottomCTA>
          <CTAText>
            Want to see more? All my projects are available on GitHub.
          </CTAText>
          <CTABtn
            href="https://github.com/Sandip4083"
            target="_blank"
            rel="noopener noreferrer"
          >
            🚀 View All Projects on GitHub
          </CTABtn>
        </BottomCTA>
      </Wrapper>
    </Container>
  );
};

export default Projects;
