import { useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import {
  FaPaperPlane,
  FaCopy,
  FaCheck,
  FaArrowRight,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaFileAlt,
} from "react-icons/fa";
import { Bio } from "../../data/constants";

/* ── Animations ── */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulseDot = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
  50%      { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
`;

/* ── Layout ── */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 80px 24px 100px;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 60px 20px 80px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1180px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 56px;
  align-items: start;
  z-index: 1;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

/* ── Left Column ── */
const InfoCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;

const SectionLabel = styled.div`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary_text};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.primary_border};
  padding: 6px 18px;
  border-radius: 100px;
`;

const Title = styled.h2`
  font-size: clamp(32px, 4vw, 44px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.7px;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  margin: 0;

  .highlight {
    display: inline-block;
    padding: 0 12px 3px;
    border-radius: 12px;
    color: ${({ theme }) => (theme.isDark ? "#e9d5ff" : "#4c1d95")};
    background: ${({ theme }) =>
      theme.isDark
        ? "linear-gradient(135deg, rgba(133, 76, 230, 0.35), rgba(0, 245, 255, 0.2))"
        : "linear-gradient(135deg, rgba(124, 58, 237, 0.18), rgba(8, 145, 178, 0.12))"};
    border: 1px solid ${({ theme }) => theme.primary_border};
  }
`;

const Desc = styled.p`
  font-size: 15.5px;
  line-height: 1.68;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 440px;
  margin: 0;
`;

const AvailabilityPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 100px;
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.accent_emerald_border};

  &::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #10b981;
    animation: ${pulseDot} 2.2s ease-in-out infinite;
    flex-shrink: 0;
  }
`;

const LinksList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 8px;
  border-top: 1px solid ${({ theme }) => theme.divider};
`;

const LinkRowBase = css`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 6px;
  border-bottom: 1px solid ${({ theme }) => theme.divider};
  text-decoration: none;
  transition: background 0.2s ease, padding-left 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.surface_subtle};
    padding-left: 12px;

    .arrow {
      transform: translateX(4px);
      color: ${({ theme }) => theme.primary_text};
    }

    .icon-tile {
      border-color: ${({ theme }) => theme.primary_border};
      color: ${({ theme }) => theme.primary_text};
      background: ${({ theme }) => theme.primary_soft};
    }
  }
`;

const LinkRow = styled.a`
  ${LinkRowBase}
`;

const EmailRow = styled.div`
  ${LinkRowBase}
`;

const IconTile = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 11px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: ${({ theme }) => theme.primary_text};
  background: ${({ theme }) => theme.primary_soft};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  transition: all 0.2s ease;
`;

const RowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;

  .label {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sub {
    font-size: 12px;
    color: ${({ theme }) => theme.text_muted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const ArrowIcon = styled(FaArrowRight)`
  font-size: 13px;
  color: ${({ theme }) => theme.text_muted};
  flex-shrink: 0;
  transition: transform 0.2s ease, color 0.2s ease;
`;

const CopyBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  flex-shrink: 0;
  color: ${({ $copied, theme }) =>
    $copied ? theme.accent_emerald : theme.primary_text};
  background: ${({ $copied, theme }) =>
    $copied ? theme.accent_emerald_soft : theme.primary_soft};
  border: 1px solid
    ${({ $copied, theme }) =>
      $copied ? theme.accent_emerald_border : theme.primary_border};
  transition: all 0.2s ease;

  &:hover {
    filter: brightness(1.05);
    transform: translateY(-1px);
  }
`;

/* ── Right Column Form Card ── */
const FormCard = styled.form`
  width: 100%;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  border-radius: 22px;
  padding: 32px 30px;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 16px 44px rgba(0, 0, 0, 0.45)"
      : "0 12px 38px rgba(15, 23, 42, 0.06)"};
  transition: background 0.3s ease, border-color 0.3s ease;

  /* Crisp gradient top border */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.accent_cyan} 0%,
      ${({ theme }) => theme.primary} 55%,
      ${({ theme }) => theme.accent_emerald} 100%
    );
  }

  @media (max-width: 640px) {
    padding: 24px 20px;
    gap: 16px;
    border-radius: 18px;
  }
`;

const FormHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 2px;

  h3 {
    font-size: 20px;
    font-weight: 700;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
    margin: 0;
  }

  p {
    font-size: 13.5px;
    color: ${({ theme }) => theme.text_muted};
    margin: 0;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const Label = styled.label`
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: 0.2px;
`;

const inputStyles = css`
  width: 100%;
  box-sizing: border-box;
  background: ${({ theme }) => theme.surface_subtle};
  border: 1.5px solid ${({ theme }) => theme.border_subtle};
  outline: none;
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 15px;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
  font-family: inherit;

  &::placeholder {
    color: ${({ theme }) => theme.text_muted};
    opacity: 0.7;
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.card};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary_soft};
  }
`;

const ContactInput = styled.input`
  ${inputStyles}
`;

const ContactTextarea = styled.textarea`
  ${inputStyles}
  resize: vertical;
  min-height: 128px;
  line-height: 1.55;
`;

const SubmitButton = styled.button`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => (theme.isDark ? "#854ce6, #0891b2" : "#7c3aed, #0891b2")}
  );
  padding: 14px 24px;
  border-radius: 12px;
  border: none;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  margin-top: 2px;
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.28);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(124, 58, 237, 0.38);
    filter: brightness(1.06);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

const MessageBox = styled.div`
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  animation: ${fadeIn} 0.25s ease;
  display: flex;
  align-items: center;
  gap: 9px;

  ${({ $success, theme }) =>
    $success
      ? css`
          color: ${theme.success_text};
          background: rgba(16, 185, 129, 0.12);
          border: 1.5px solid rgba(16, 185, 129, 0.35);
        `
      : css`
          color: ${theme.error_text};
          background: rgba(220, 38, 38, 0.1);
          border: 1.5px solid rgba(220, 38, 38, 0.35);
        `}
`;

const Contact = () => {
  const [messageText, setMessageText] = useState(null);
  const [messageType, setMessageType] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const msgTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (msgTimerRef.current) clearTimeout(msgTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const clearMessageAfter = (ms = 6000) => {
    if (msgTimerRef.current) clearTimeout(msgTimerRef.current);
    msgTimerRef.current = setTimeout(() => {
      setMessageText(null);
      setMessageType(null);
    }, ms);
  };

  const handleCopyEmail = async () => {
    if (!Bio.email) return;
    try {
      await navigator.clipboard.writeText(Bio.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setMessageText(null);
    setMessageType(null);

    try {
      const formData = new FormData(e.target);
      const response = await fetch("https://formspree.io/f/mgvlbwnb", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setMessageType("success");
        setMessageText("Message sent! I'll get back to you soon.");
        e.target.reset();
      } else {
        let errText = "Failed to send. Please try again.";
        try {
          const data = await response.json();
          if (data?.error) errText = data.error;
        } catch {}
        setMessageType("error");
        setMessageText(errText);
      }
    } catch {
      setMessageType("error");
      setMessageText("Connection error. Check your internet and try again.");
    } finally {
      setIsSending(false);
      clearMessageAfter(6000);
    }
  };

  const quickLinks = [
    {
      label: "LinkedIn",
      sub: "Let's connect professionally",
      href: Bio.linkedin,
      icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      sub: "Explore my repositories",
      href: Bio.github,
      icon: FaGithub,
    },
    {
      label: "Twitter / X",
      sub: "Follow updates & thoughts",
      href: Bio.twitter,
      icon: FaTwitter,
    },
    {
      label: "Instagram",
      sub: "Connect casually",
      href: Bio.insta,
      icon: FaInstagram,
    },
    {
      label: "Resume",
      sub: "View latest CV online",
      href: Bio.resume,
      icon: FaFileAlt,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <Container id="contact">
      <Wrapper>
        {/* Left: Heading & Quick Connect Links */}
        <InfoCol>
          <SectionLabel>Contact</SectionLabel>
          <Title>
            Feel free to get <span className="highlight">in touch</span> with
            me!
          </Title>
          <Desc>
            If you have an opportunity, collaboration idea, or a challenge where
            I can help, I'd love to hear from you.
          </Desc>
          <AvailabilityPill>
            Open to opportunities · Replies within 24h
          </AvailabilityPill>

          <LinksList>
            {Bio.email && (
              <EmailRow>
                <IconTile className="icon-tile">
                  <FaEnvelope />
                </IconTile>
                <RowText>
                  <a
                    href={`mailto:${Bio.email}`}
                    className="label"
                    style={{ textDecoration: "none" }}
                  >
                    {Bio.email}
                  </a>
                  <span className="sub">Direct email</span>
                </RowText>
                <CopyBtn
                  type="button"
                  $copied={copied}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                  {copied ? "Copied" : "Copy"}
                </CopyBtn>
              </EmailRow>
            )}

            {quickLinks.map(({ label, sub, href, icon: Icon }) => (
              <LinkRow
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconTile className="icon-tile">
                  <Icon />
                </IconTile>
                <RowText>
                  <span className="label">{label}</span>
                  <span className="sub">{sub}</span>
                </RowText>
                <ArrowIcon className="arrow" />
              </LinkRow>
            ))}
          </LinksList>
        </InfoCol>

        {/* Right: Message Form Card */}
        <FormCard onSubmit={handleSubmit}>
          <FormHeader>
            <h3>Send a Message</h3>
            <p>Drop a quick note and I'll respond promptly.</p>
          </FormHeader>

          <FormRow>
            <InputGroup>
              <Label htmlFor="contact-name">Name</Label>
              <ContactInput
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your full name"
                required
              />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="contact-email">Email</Label>
              <ContactInput
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </InputGroup>
          </FormRow>

          <InputGroup>
            <Label htmlFor="contact-subject">Subject</Label>
            <ContactInput
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Role, project, or inquiry"
            />
          </InputGroup>

          <InputGroup>
            <Label htmlFor="contact-message">Message</Label>
            <ContactTextarea
              id="contact-message"
              rows="5"
              name="message"
              placeholder="Tell me about the opportunity or project..."
              required
            />
          </InputGroup>

          <SubmitButton type="submit" disabled={isSending}>
            <FaPaperPlane size={13} />
            {isSending ? "Sending..." : "Send Message"}
          </SubmitButton>

          {messageText && (
            <MessageBox $success={messageType === "success"} role="status">
              {messageText}
            </MessageBox>
          )}
        </FormCard>
      </Wrapper>
    </Container>
  );
};

export default Contact;
