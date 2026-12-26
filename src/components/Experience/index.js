import React from "react";
import styled from "styled-components";
import Timeline from "@mui/lab/Timeline";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import { experiences } from "../../data/constants";
import ExperienceCard from "../Cards/ExperienceCard";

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
  align-items: center;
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

const ComingSoonCard = styled.div`
  margin-top: 48px;
  width: 100%;
  max-width: 600px;
  background: ${({ theme }) => theme.card_alpha};
  border: 1px dashed ${({ theme }) => theme.primary_border};
  border-radius: 20px;
  padding: 52px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  box-shadow: ${({ theme }) => (theme.isDark ? "none" : theme.shadow_card)};

  .icon {
    font-size: 52px;
    line-height: 1;
  }

  .title {
    font-size: 22px;
    font-weight: 700;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
  }

  .sub {
    font-size: 15px;
    color: ${({ theme }) => theme.text_secondary};
    max-width: 380px;
    line-height: 1.65;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(133, 76, 230, 0.1);
    border: 1px solid rgba(133, 76, 230, 0.3);
    border-radius: 100px;
    padding: 6px 16px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.primary_text};
    margin-top: 8px;

    &::before {
      content: "⚡";
    }
  }
`;

const TimelineSection = styled.div`
  width: 100%;
  max-width: 1180px;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;

const StyledTimelineItem = styled(TimelineItem)`
  width: 100%;
  min-height: 0;

  &::before {
    display: none;
    content: none;
    flex: 0;
    padding: 0;
  }
`;

const StyledTimelineDot = styled(TimelineDot)`
  && {
    background: linear-gradient(135deg, #00f5ff, #854ce6);
    border: none;
    box-shadow:
      0 0 0 4px rgba(0, 245, 255, 0.15),
      0 0 12px rgba(0, 245, 255, 0.3);
    width: 14px;
    height: 14px;
    margin: 26px 0 8px;
  }
`;

const StyledTimelineConnector = styled(TimelineConnector)`
  && {
    background: linear-gradient(
      180deg,
      rgba(0, 245, 255, 0.4) 0%,
      rgba(133, 76, 230, 0.4) 100%
    );
    width: 2px;
    min-height: 30px;
  }
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <SectionLabel>Professional</SectionLabel>
        <Title>
          Work <span>Experience</span>
        </Title>
        <Desc>
          My professional journey and contributions to impactful projects.
        </Desc>
        {experiences && experiences.length > 0 ? (
          <TimelineSection>
            <Timeline sx={{ width: "100%", p: 0, m: 0 }}>
              {experiences.map((experience, index) => (
                <StyledTimelineItem key={index}>
                  <TimelineSeparator>
                    <StyledTimelineDot />
                    {index !== experiences.length - 1 && (
                      <StyledTimelineConnector />
                    )}
                  </TimelineSeparator>
                  <TimelineContent
                    sx={{
                      py: "8px",
                      pl: { xs: 1.5, sm: 2.5 },
                      pr: 0,
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <ExperienceCard experience={experience} />
                  </TimelineContent>
                </StyledTimelineItem>
              ))}
            </Timeline>
          </TimelineSection>
        ) : (
          <ComingSoonCard>
            <div className="icon">🚀</div>
            <div className="title">Building Experience</div>
            <div className="sub">
              Currently focused on academic excellence at KIIT University and
              personal projects. Professional work experience will be added here
              soon.
            </div>
            <div className="badge">Actively seeking opportunities</div>
          </ComingSoonCard>
        )}
      </Wrapper>
    </Container>
  );
};

export default Experience;
