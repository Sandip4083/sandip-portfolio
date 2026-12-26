import styled from "styled-components";
import { education } from "../../data/constants";
import EducationCard from "../Cards/EducationCard";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 80px 24px 100px;

  @media (max-width: 960px) {
    padding: 60px 20px 80px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 1180px;
  gap: 14px;
  z-index: 1;
`;

const SectionLabel = styled.div`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.accent_cyan};
  background: ${({ theme }) => theme.accent_cyan_soft};
  border: 1px solid ${({ theme }) => theme.accent_cyan_border};
  padding: 6px 18px;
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

  @media (max-width: 900px) {
    text-align: center;
    align-self: center;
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

const EducationList = styled.div`
  width: 100%;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Education = () => {
  return (
    <Container id="education">
      <Wrapper>
        <SectionLabel>Academic</SectionLabel>
        <Title>
          My <span>Education</span>
        </Title>
        <Desc>
          My academic journey has shaped my technical foundation and
          problem-solving mindset.
        </Desc>
        <EducationList>
          {education.map((edu, index) => (
            <EducationCard key={edu.id ?? index} education={edu} />
          ))}
        </EducationList>
      </Wrapper>
    </Container>
  );
};

export default Education;
