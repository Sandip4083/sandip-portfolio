import styled from 'styled-components'
import { FaExternalLinkAlt } from 'react-icons/fa'

const LiveLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.accent_cyan};
    text-decoration: none;
    margin-top: 10px;
    width: fit-content;
    padding: 6px 14px;
    border-radius: 8px;
    background: ${({ theme }) => theme.accent_cyan_soft};
    border: 1px solid ${({ theme }) => theme.accent_cyan_border};
    transition: all 0.25s ease;

    &:hover {
        background: ${({ theme }) =>
          theme.isDark ? "rgba(0, 245, 255, 0.15)" : "rgba(8, 145, 178, 0.16)"};
        border-color: ${({ theme }) => theme.accent_cyan};
        box-shadow: 0 0 12px ${({ theme }) => theme.accent_cyan_soft};
        transform: translateY(-1px);
    }
`

const Document = styled.img`
    display: none;
    height: 70px;
    width: fit-content;
    background-color: #000;
    border-radius: 10px;
    &:hover{
        cursor: pointer;
        opacity: 0.8;
    }
`

const Description = styled.div`
    width: 100%;
    font-size: 15px;
    font-weight: 400;
    color: ${({ theme }) => theme.text_secondary};
    margin-bottom: 10px;
    @media only screen and (max-width: 768px){
        font-size: 12px;
    }
`

const Span = styled.span`
overflow: hidden;
display: -webkit-box;
max-width: 100%;
-webkit-line-clamp: 4;
-webkit-box-orient: vertical;
text-overflow: ellipsis;
white-space: pre-wrap;
`

const Card = styled.div`
    width: 650px;
    border-radius: 16px;
    background-color: ${({ theme }) => theme.card};
    padding: 12px 16px;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: all 0.3s ease-in-out;

    /* Neon Border */
    border: 2px solid ${({ theme }) =>
      theme.isDark ? theme.primary : theme.primary_border};
    box-shadow: ${({ theme }) =>
      theme.isDark
        ? `0 0 12px ${theme.primary}55, 0 0 24px ${theme.primary}33`
        : theme.shadow_card};

    &:hover {
        transform: translateY(-8px);
        box-shadow: ${({ theme }) =>
          theme.isDark
            ? `0 0 18px ${theme.primary}, 0 0 36px ${theme.primary}aa`
            : `0 12px 32px rgba(124, 58, 237, 0.18)`};
        border-color: ${({ theme }) => theme.primary};
    }

    @media only screen and (max-width: 768px){
        padding: 10px;
        gap: 8px;
        width: 300px;
    }

    &:hover ${Document}{
        display: flex;
    }

    &:hover ${Span}{
        overflow: visible;
        -webkit-line-clamp: unset;
    }
`;


const Top = styled.div`
    width: 100%;
    display: flex;
    gap: 12px
`

const Image = styled.img`
    height: 50px;
    background-color: ${({ theme }) => theme.image_bg};
    border-radius: 10px;
    margin-top: 4px;
    @media only screen and (max-width: 768px){
        height: 40px;
    }
`

const Body = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column; 
`


const Role = styled.div`
    font-size: 18px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
    @media only screen and (max-width: 768px){
        font-size: 14px;
    }
`

const Company = styled.div`
    font-size: 14px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_secondary};
    @media only screen and (max-width: 768px){
        font-size: 12px;
    }
`

const Date = styled.div`
    font-size: 12px;
    font-weight: 400;
    color: ${({ theme }) => theme.text_muted};
    @media only screen and (max-width: 768px){
        font-size: 10px;
    }
`


const Skills = styled.div`
    width: 100%;
    display: flex;
    gap: 12px;
    margin-top: -10px;
`

const ItemWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`

const Skill = styled.div`
    font-size: 15px;
    font-weight: 400;
    color: ${({ theme }) => theme.text_primary};
    @media only screen and (max-width: 768px){
        font-size: 12px;
    }
`



const ExperienceCard = ({ experience }) => {
    return (
        <Card>
            <Top>
                <Image
                    src={experience.img}
                    alt={experience.company}
                    loading="eager"
                    decoding="async"
                />
                <Body>
                    <Role>{experience.role}</Role>
                    <Company>{experience.company}</Company>
                    <Date>{experience.date}</Date>
                </Body>
            </Top>
            <Description>
                {experience?.desc &&
                    <Span>{experience?.desc}</Span>

                }
                {experience?.skills &&
                    <>
                        <br />
                        <Skills>
                            <b>Skills:</b>
                            <ItemWrapper>
                                {experience?.skills?.map((skill, index) => (
                                    <Skill>• {skill}</Skill>
                                ))}
                            </ItemWrapper>
                        </Skills>
                    </>
                }
            </Description>
            {experience.live && (
                <LiveLink href={experience.live} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt size={11} /> Live Project
                </LiveLink>
            )}
            {experience.doc &&
                <a href={experience.doc} target="new">
                    <Document src={experience.doc} />
                </a>
            }
        </Card>
    )
}

export default ExperienceCard