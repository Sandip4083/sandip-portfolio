import styled from 'styled-components';

const Card = styled.div`
  width: 600px;
  border-radius: 18px;
  background: ${({ theme }) => theme.card_alpha};
  padding: 22px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid ${({ theme }) => theme.accent_cyan_border};
  box-shadow: ${({ theme }) => (theme.isDark ? 'none' : theme.shadow_card)};
  transition: all 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent_cyan};
    box-shadow: 0 8px 32px ${({ theme }) => theme.accent_cyan_soft};
    transform: translateY(-4px);
  }

  @media only screen and (max-width: 768px) {
    padding: 18px 20px;
    gap: 10px;
    width: 300px;
  }
`;

const Top = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  align-items: flex-start;
`;

const Image = styled.img`
  height: 54px;
  width: 54px;
  border-radius: 12px;
  object-fit: contain;
  border: 1.5px solid ${({ theme }) => theme.accent_cyan_border};
  background: ${({ theme }) => theme.surface_subtle};
  padding: 5px;
  flex-shrink: 0;

  @media only screen and (max-width: 768px) {
    height: 44px;
    width: 44px;
  }
`;

const Body = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Name = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  font-family: 'Space Grotesk', 'Inter', sans-serif;

  @media only screen and (max-width: 768px) {
    font-size: 15px;
  }
`;

const Degree = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};

  @media only screen and (max-width: 768px) {
    font-size: 13px;
  }
`;

const DateBadge = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent_cyan};
  background: ${({ theme }) => theme.accent_cyan_soft};
  border: 1px solid ${({ theme }) => theme.accent_cyan_border};
  padding: 3px 10px;
  border-radius: 7px;
  width: fit-content;
  margin-top: 2px;

  @media only screen and (max-width: 768px) {
    font-size: 11px;
    padding: 2px 8px;
  }
`;

const Grade = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};
  padding: 8px 14px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "🎓";
    font-size: 15px;
  }

  b {
    color: ${({ theme }) => theme.primary_text};
    font-weight: 700;
  }

  @media only screen and (max-width: 768px) {
    font-size: 13px;
    padding: 7px 12px;
  }
`;

const Description = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.7;

  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Span = styled.span`
  overflow: hidden;
  display: -webkit-box;
  max-width: 100%;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;

  ${Card}:hover & {
    overflow: visible;
    -webkit-line-clamp: unset;
  }
`;

const EducationCard = ({ education }) => {
  return (
    <Card>
      <Top>
        <Image
          src={education.img}
          alt={education.school}
          loading="eager"
          decoding="async"
        />
        <Body>
          <Name>{education.school}</Name>
          <Degree>{education.degree}</Degree>
          <DateBadge>{education.date}</DateBadge>
        </Body>
      </Top>
      <Grade>
        <b>CGPA:</b> {education.cgpa}
      </Grade>
      <Description>
        <Span>{education.desc}</Span>
      </Description>
    </Card>
  );
};

export default EducationCard;