import { useEffect, useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";
import {
  FaRegStar,
  FaCodeBranch,
  FaGithub,
  FaExternalLinkAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { Bio } from "../../data/constants";
import FallbackAvatar from "../../images/sandip.webp";

/* ── Config ── */
const getUsername = (githubUrl) => {
  try {
    const parts = new URL(githubUrl).pathname.split("/").filter(Boolean);
    return parts[0] || "Sandip4083";
  } catch {
    return "Sandip4083";
  }
};

const GITHUB_USERNAME = getUsername(Bio.github);
const CACHE_KEY = `gh_profile_${GITHUB_USERNAME}_v1`;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const PINNED_REPO_ORDER = [
  "taskflow",
  "kiitgo-transport-system",
  "smart-ordering-and-billing",
  "sandip-portfolio",
];
const HIDDEN_REPOS = ["silentping"];

const LANG_COLORS = {
  JavaScript: "#2563eb",
  Dart: "#10b981",
  HTML: "#f97316",
  CSS: "#eab308",
  TypeScript: "#ec4899",
  Python: "#3776ab",
  Java: "#e11d48",
  "Jupyter Notebook": "#f59e0b",
  "C++": "#8b5cf6",
  C: "#64748b",
  Kotlin: "#7c3aed",
  Shell: "#16a34a",
  PHP: "#6366f1",
};

const FALLBACK_COLORS = [
  "#2563eb",
  "#10b981",
  "#f97316",
  "#eab308",
  "#ec4899",
  "#8b5cf6",
];

const getLangColor = (lang, idx = 0) =>
  LANG_COLORS[lang] || FALLBACK_COLORS[idx % FALLBACK_COLORS.length];

/* ── Animations ── */
const shimmer = keyframes`
  0%   { opacity: 0.45; }
  50%  { opacity: 0.85; }
  100% { opacity: 0.45; }
`;

/* ── Layout ── */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 80px 24px 100px;

  @media (max-width: 960px) {
    padding: 60px 20px 80px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1180px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;

  @media (max-width: 900px) {
    align-items: center;
    text-align: center;
  }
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
`;

const Subtitle = styled.p`
  font-size: 15.5px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  line-height: 1.6;

  a {
    color: ${({ theme }) => theme.text_primary};
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: ${({ theme }) => theme.primary_border};
    transition: color 0.2s ease, text-decoration-color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.primary_text};
      text-decoration-color: ${({ theme }) => theme.primary_text};
    }
  }
`;

/* ── Top 2-Column Overview ── */
const TopGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 8px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  border-radius: 20px;
  padding: 26px 28px;
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 8px 28px rgba(0, 0, 0, 0.35)"
      : "0 4px 20px rgba(15, 23, 42, 0.05)"};
  transition: background 0.3s ease, border-color 0.3s ease;

  @media (max-width: 640px) {
    padding: 22px 20px;
  }
`;

/* ── Left Profile Stats Card ── */
const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
`;

const Avatar = styled.img`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
  border: 2px solid ${({ theme }) => theme.primary_border};
  background: ${({ theme }) => theme.image_bg};
  flex-shrink: 0;
`;

const ProfileMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;

  .badges {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    width: fit-content;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 3px 9px;
    border-radius: 6px;
    color: ${({ theme }) => theme.primary_text};
    background: ${({ theme }) => theme.primary_soft};
    border: 1px solid ${({ theme }) => theme.primary_border};
  }

  .since {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    width: fit-content;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    padding: 3px 9px;
    border-radius: 6px;
    color: ${({ theme }) => theme.accent_cyan};
    background: ${({ theme }) => theme.accent_cyan_soft};
    border: 1px solid ${({ theme }) => theme.accent_cyan_border};
  }

  .handle {
    font-size: 13.5px;
    color: ${({ theme }) => theme.text_secondary};
    text-decoration: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
      color: ${({ theme }) => theme.text_primary};
    }
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 24px;
`;

const StatBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.text_muted};
  }

  .value {
    font-size: 30px;
    font-weight: 800;
    line-height: 1.1;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
  }

  @media (max-width: 640px) {
    .value {
      font-size: 26px;
    }
  }
`;

/* ── Right Languages Donut Card ── */
const PanelLabel = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_muted};
  margin-bottom: 18px;
`;

const DonutLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 520px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const DonutBox = styled.div`
  position: relative;
  width: 156px;
  height: 156px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DonutCenter = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  pointer-events: none;

  .pct {
    font-size: 26px;
    font-weight: 800;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
    line-height: 1.1;
  }

  .lang {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_muted};
    margin-top: 2px;
    max-width: 84px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const LangLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  width: 100%;
`;

const LegendRow = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 9px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.primary_border : "transparent"};
  background: ${({ $active, theme }) =>
    $active ? theme.primary_soft : "transparent"};
  cursor: pointer;
  font-family: inherit;
  transition: background 0.18s ease, border-color 0.18s ease;

  .left {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-size: 13.5px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: ${({ $active, theme }) =>
      $active ? theme.text_primary : theme.text_secondary};
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .count {
    font-size: 13.5px;
    font-weight: 700;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
  }

  &:hover {
    background: ${({ theme }) => theme.surface_subtle};
    .left {
      color: ${({ theme }) => theme.text_primary};
    }
  }
`;

/* ── Top Repositories Row ── */
const ReposHeader = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.text_primary};
    font-family: "Space Grotesk", "Inter", sans-serif;
    margin: 0;
  }

  span {
    font-size: 13.5px;
    color: ${({ theme }) => theme.text_muted};
  }
`;

const ResetBtn = styled.button`
  border: 1px solid ${({ theme }) => theme.primary_border};
  background: ${({ theme }) => theme.primary_soft};
  color: ${({ theme }) => theme.primary_text};
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 100px;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.primary_hover_bg};
  }
`;

const RepoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1040px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const RepoCard = styled.a`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 18px 16px;
  border-radius: 18px;
  text-decoration: none;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  box-shadow: ${({ theme }) =>
    theme.isDark
      ? "0 4px 18px rgba(0, 0, 0, 0.32)"
      : "0 3px 16px rgba(15, 23, 42, 0.045)"};
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.primary_border};
    box-shadow: ${({ theme }) =>
      theme.isDark
        ? "0 14px 32px rgba(0, 0, 0, 0.5)"
        : "0 12px 28px rgba(15, 23, 42, 0.09)"};
  }
`;

const RepoTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  .lang {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.text_muted};
    min-width: 0;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .stars {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_secondary};
    flex-shrink: 0;
  }
`;

const RepoName = styled.div`
  font-size: 15.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  font-family: "Space Grotesk", "Inter", sans-serif;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RepoDesc = styled.p`
  font-size: 12.8px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`;

const RepoFooter = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};
  margin-top: auto;
  padding-top: 6px;
`;

const SkeletonBox = styled.div`
  height: ${({ $h }) => $h || "180px"};
  border-radius: 20px;
  background: ${({ theme }) => theme.surface_subtle};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

const FallbackCard = styled.div`
  padding: 28px;
  border-radius: 20px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border_subtle};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;

  p {
    margin: 0;
    font-size: 14.5px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const ProfileBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #7c3aed, #0891b2);
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.06);
  }
`;

/* ── Component ── */
const GitHubProfile = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedLang, setSelectedLang] = useState(null);
  const [hoveredLang, setHoveredLang] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (
            cached?.user &&
            Array.isArray(cached?.repos) &&
            Date.now() - cached.fetchedAt < CACHE_TTL_MS
          ) {
            if (!cancelled) {
              setData({ user: cached.user, repos: cached.repos });
              setLoading(false);
            }
            return;
          }
        }
      } catch {}

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API request failed");
        }

        const [user, repos] = await Promise.all([
          userRes.json(),
          reposRes.json(),
        ]);

        const payload = { user, repos: Array.isArray(repos) ? repos : [] };
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ...payload, fetchedAt: Date.now() })
          );
        } catch {}

        if (!cancelled) {
          setData(payload);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    if (!data) return null;
    const totalStars = data.repos.reduce(
      (sum, r) => sum + (r.stargazers_count || 0),
      0
    );
    return {
      repos: data.user.public_repos ?? data.repos.length,
      followers: data.user.followers ?? 0,
      following: data.user.following ?? 0,
      stars: totalStars,
      avatar: data.user.avatar_url || FallbackAvatar,
    };
  }, [data]);

  const { languages, totalLangRepos } = useMemo(() => {
    if (!data) return { languages: [], totalLangRepos: 0 };
    const counts = {};
    data.repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count], idx) => ({
        name,
        count,
        color: getLangColor(name, idx),
      }));
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return { languages: sorted, totalLangRepos: total };
  }, [data]);

  const topRepos = useMemo(() => {
    if (!data) return [];
    const own = data.repos.filter(
      (r) =>
        !r.fork &&
        !HIDDEN_REPOS.some((h) => r.name.toLowerCase().includes(h))
    );
    const pool = own.length > 0 ? own : data.repos;

    const getPinIndex = (name) => {
      const lower = name.toLowerCase();
      const idx = PINNED_REPO_ORDER.findIndex(
        (p) => lower === p || lower.includes(p)
      );
      return idx === -1 ? PINNED_REPO_ORDER.length : idx;
    };

    const filtered = selectedLang
      ? pool.filter((r) => r.language === selectedLang)
      : pool;

    return [...filtered]
      .sort((a, b) => {
        const pinDiff = getPinIndex(a.name) - getPinIndex(b.name);
        if (pinDiff !== 0) return pinDiff;
        if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
          return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        }
        return new Date(b.pushed_at) - new Date(a.pushed_at);
      })
      .slice(0, 4);
  }, [data, selectedLang]);

  const activeLangName =
    hoveredLang || selectedLang || languages[0]?.name || "";
  const activeLangObj = languages.find((l) => l.name === activeLangName);
  const activePct =
    activeLangObj && totalLangRepos > 0
      ? Math.round((activeLangObj.count / totalLangRepos) * 100)
      : 0;

  /* SVG Donut geometry */
  const size = 156;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const sumTop = languages.reduce((s, l) => s + l.count, 0) || 1;
  const gap = languages.length > 1 ? 3 : 0;

  let cumulative = 0;
  const slices = languages.map((lang) => {
    const frac = lang.count / sumTop;
    const dashLen = Math.max(frac * circumference - gap, 1);
    const offset = -cumulative;
    cumulative += frac * circumference;
    return { ...lang, dashLen, offset };
  });

  const handleToggleLang = (name) => {
    setSelectedLang((prev) => (prev === name ? null : name));
  };

  return (
    <Container id="github">
      <Wrapper>
        <Header>
          <SectionLabel>Open Source</SectionLabel>
          <Title>
            GitHub <span>Profile</span>
          </Title>
          <Subtitle>
            Live from{" "}
            <a href={Bio.github} target="_blank" rel="noopener noreferrer">
              github.com/{GITHUB_USERNAME}
            </a>
            .
          </Subtitle>
        </Header>

        {loading ? (
          <>
            <TopGrid>
              <SkeletonBox $h="216px" />
              <SkeletonBox $h="216px" />
            </TopGrid>
            <RepoGrid>
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBox key={i} $h="138px" />
              ))}
            </RepoGrid>
          </>
        ) : error || !stats ? (
          <FallbackCard>
            <p>
              Live GitHub statistics are temporarily unavailable (rate limit or
              offline). Visit my profile directly to explore all repositories.
            </p>
            <ProfileBtn
              href={Bio.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={16} />
              Visit github.com/{GITHUB_USERNAME}
              <FaExternalLinkAlt size={11} />
            </ProfileBtn>
          </FallbackCard>
        ) : (
          <>
            <TopGrid>
              {/* Left: Profile Stats */}
              <Panel>
                <ProfileHeader>
                  <Avatar
                    src={stats.avatar}
                    alt={`${GITHUB_USERNAME} GitHub avatar`}
                    loading="eager"
                    decoding="async"
                  />
                  <ProfileMeta>
                    <div className="badges">
                      <span className="badge">
                        <FaGithub size={11} /> GitHub
                      </span>
                      <span className="since">
                        <FaCalendarAlt size={10} /> Since 2022
                      </span>
                    </div>
                    <a
                      className="handle"
                      href={Bio.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/{GITHUB_USERNAME}
                    </a>
                  </ProfileMeta>
                </ProfileHeader>

                <StatsGrid>
                  <StatBlock>
                    <span className="label">Repositories</span>
                    <span className="value">{stats.repos}</span>
                  </StatBlock>
                  <StatBlock>
                    <span className="label">Followers</span>
                    <span className="value">{stats.followers}</span>
                  </StatBlock>
                  <StatBlock>
                    <span className="label">Following</span>
                    <span className="value">{stats.following}</span>
                  </StatBlock>
                  <StatBlock>
                    <span className="label">Stars Earned</span>
                    <span className="value">{stats.stars}</span>
                  </StatBlock>
                </StatsGrid>
              </Panel>

              {/* Right: Languages Donut */}
              <Panel>
                <PanelLabel>Profile Languages</PanelLabel>
                {languages.length > 0 ? (
                  <DonutLayout>
                    <DonutBox>
                      <svg
                        width={size}
                        height={size}
                        viewBox={`0 0 ${size} ${size}`}
                        role="img"
                        aria-label="GitHub profile languages donut chart"
                      >
                        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
                          {slices.map((slice) => {
                            const isDimmed =
                              (hoveredLang || selectedLang) &&
                              slice.name !== activeLangName;
                            return (
                              <circle
                                key={slice.name}
                                cx={size / 2}
                                cy={size / 2}
                                r={radius}
                                fill="none"
                                stroke={slice.color}
                                strokeWidth={
                                  slice.name === activeLangName
                                    ? strokeWidth + 2
                                    : strokeWidth
                                }
                                strokeDasharray={`${slice.dashLen} ${circumference}`}
                                strokeDashoffset={slice.offset}
                                opacity={isDimmed ? 0.3 : 1}
                                style={{
                                  cursor: "pointer",
                                  transition:
                                    "opacity 0.2s ease, stroke-width 0.2s ease",
                                }}
                                onMouseEnter={() => setHoveredLang(slice.name)}
                                onMouseLeave={() => setHoveredLang(null)}
                                onClick={() => handleToggleLang(slice.name)}
                              />
                            );
                          })}
                        </g>
                      </svg>
                      <DonutCenter>
                        <span className="pct">{activePct}%</span>
                        <span className="lang">{activeLangName}</span>
                      </DonutCenter>
                    </DonutBox>

                    <LangLegend>
                      {languages.map((lang) => {
                        const isActive = selectedLang === lang.name;
                        return (
                          <LegendRow
                            key={lang.name}
                            type="button"
                            $active={isActive}
                            onMouseEnter={() => setHoveredLang(lang.name)}
                            onMouseLeave={() => setHoveredLang(null)}
                            onClick={() => handleToggleLang(lang.name)}
                          >
                            <span className="left">
                              <span
                                className="dot"
                                style={{ backgroundColor: lang.color }}
                              />
                              {lang.name}
                            </span>
                            <span className="count">{lang.count}</span>
                          </LegendRow>
                        );
                      })}
                    </LangLegend>
                  </DonutLayout>
                ) : (
                  <Subtitle>No language data available yet.</Subtitle>
                )}
              </Panel>
            </TopGrid>

            <ReposHeader>
              <h3>
                {selectedLang
                  ? `Top ${selectedLang} repositories`
                  : "Top repositories"}
              </h3>
              <span>Pick a language above to explore more.</span>
              {selectedLang && (
                <ResetBtn type="button" onClick={() => setSelectedLang(null)}>
                  Show all
                </ResetBtn>
              )}
            </ReposHeader>

            <RepoGrid>
              {topRepos.map((repo) => {
                const dotColor = repo.language
                  ? getLangColor(repo.language)
                  : "#64748b";
                return (
                  <RepoCard
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <RepoTop>
                      <span className="lang">
                        <span
                          className="dot"
                          style={{ backgroundColor: dotColor }}
                        />
                        {repo.language || "Other"}
                      </span>
                      <span className="stars">
                        <FaRegStar size={11} />
                        {repo.stargazers_count || 0}
                      </span>
                    </RepoTop>
                    <RepoName title={repo.name}>{repo.name}</RepoName>
                    <RepoDesc>
                      {repo.description ||
                        "Open-source project on GitHub. Click to view code and documentation."}
                    </RepoDesc>
                    <RepoFooter>
                      <FaCodeBranch size={10} />
                      <span>
                        {repo.forks_count || 0}{" "}
                        {(repo.forks_count || 0) === 1 ? "fork" : "forks"}
                      </span>
                    </RepoFooter>
                  </RepoCard>
                );
              })}
            </RepoGrid>
          </>
        )}
      </Wrapper>
    </Container>
  );
};

export default GitHubProfile;
