import { useEffect, useState } from "react";
import { Box, Typography, Stack } from "@mui/material";

import Header from "../components/Header";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

type LocalAiData = Record<string, any>;

/** Smoothly counts a number up once on mount. */
function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function StatTile({
  icon,
  target,
  suffix = "",
  label,
  delay,
}: {
  icon: React.ReactNode;
  target: number;
  suffix?: string;
  label: string;
  delay: number;
}) {
  const value = useCountUp(target);

  return (
    <Box
      className="reveal"
      sx={{
        animationDelay: `${delay}ms`,
        flex: 1,
        minWidth: 150,
        p: 2.5,
        borderRadius: "22px",
        backgroundColor: "rgba(255,255,255,0.72)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06)",
        transition: "transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .35s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.04), 0 20px 44px rgba(0,0,0,0.10)",
        },
      }}
    >
      <Box sx={{ color: "primary.main", mb: 1.5, display: "flex" }}>{icon}</Box>
      <Typography
        sx={{
          fontSize: 38,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value.toLocaleString("en-IN")}
        {suffix}
      </Typography>
      <Typography sx={{ mt: 0.75, fontSize: 14, color: "text.secondary" }}>{label}</Typography>
    </Box>
  );
}

export default function LogInteraction() {
  const [aiData, setAiData] = useState<LocalAiData | null>(null);

  return (
    <>
      <Header />

      <Box sx={{ px: { xs: 2, md: 4 }, pb: 8 }}>
        <Box sx={{ maxWidth: 1480, mx: "auto" }}>
          {/* HERO */}
          <Box
            sx={{
              textAlign: "center",
              pt: { xs: 7, md: 11 },
              pb: { xs: 5, md: 8 },
              maxWidth: 900,
              mx: "auto",
            }}
          >
            <Box
              className="reveal"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.8,
                mb: 3,
                borderRadius: 980,
                fontSize: 13.5,
                fontWeight: 500,
                color: "primary.main",
                backgroundColor: "rgba(0,113,227,0.08)",
              }}
            >
              <AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />
              Powered by Groq · LangGraph · FastAPI
            </Box>

            <Typography
              component="h1"
              className="reveal"
              sx={{
                animationDelay: "80ms",
                fontSize: { xs: 40, sm: 56, md: 76 },
                lineHeight: 1.04,
                fontWeight: 700,
                letterSpacing: "-0.045em",
              }}
            >
              Every conversation,
              <br />
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(90deg,#0071E3 0%,#5E5CE6 50%,#BF5AF2 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                }}
              >
                perfectly logged.
              </Box>
            </Typography>

            <Typography
              className="reveal"
              sx={{
                animationDelay: "160ms",
                mt: 3,
                mx: "auto",
                maxWidth: 620,
                fontSize: { xs: 17, md: 21 },
                lineHeight: 1.45,
                color: "text.secondary",
                letterSpacing: "-0.015em",
              }}
            >
              Just describe your meeting with a healthcare professional. Your AI assistant
              fills the form, finds the HCP and writes the summary for you.
            </Typography>
          </Box>

          {/* STATS */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2.5}
            sx={{ maxWidth: 900, mx: "auto", mb: { xs: 6, md: 9 } }}
          >
            <StatTile
              icon={<ForumRoundedIcon sx={{ fontSize: 26 }} />}
              target={1200}
              suffix="+"
              label="Interactions logged"
              delay={240}
            />
            <StatTile
              icon={<LocalHospitalRoundedIcon sx={{ fontSize: 26 }} />}
              target={420}
              label="HCP profiles"
              delay={320}
            />
            <StatTile
              icon={<BoltRoundedIcon sx={{ fontSize: 26 }} />}
              target={98}
              suffix="%"
              label="AI accuracy"
              delay={400}
            />
          </Stack>

          {/* WORKSPACE */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "minmax(0,1.7fr) minmax(0,1fr)" },
              gap: { xs: 3, md: 4 },
              alignItems: "start",
            }}
          >
            <Box className="reveal" sx={{ animationDelay: "480ms" }}>
              <InteractionForm aiData={aiData} />
            </Box>

            <Box
              className="reveal"
              sx={{
                animationDelay: "560ms",
                position: { lg: "sticky" },
                top: { lg: 84 },
              }}
            >
              <ChatPanel setAiData={(data) => setAiData(data)} />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
