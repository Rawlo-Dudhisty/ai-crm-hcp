import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Chip,
  Stack,
  Paper,
} from "@mui/material";

import Header from "../components/Header";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import DashboardIcon from "@mui/icons-material/Dashboard";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PsychologyIcon from "@mui/icons-material/Psychology";
import GroupsIcon from "@mui/icons-material/Groups";

interface AiData {
  [key: string]: string | undefined;
}

export default function LogInteraction() {
  const [aiData, setAiData] = useState<AiData | null>(null);

  return (
    <>
      <Header />

      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `
linear-gradient(
rgba(7,25,52,.78),
rgba(7,25,52,.78)
),
url("frontend/public/crm.jpeg")
`,

backgroundSize:"cover",

backgroundPosition:"center",
          py: 4,
          px: {
            xs: 2,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            maxWidth: 1600,
            mx: "auto",
          }}
        >
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{ mb: 3 }}
          >
            <Link
              underline="hover"
              color="inherit"
              href="#"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <DashboardIcon fontSize="small" />
              Dashboard
            </Link>

            <Typography color="text.primary">
              AI Healthcare CRM
            </Typography>
          </Breadcrumbs>

          {/* HERO */}
          <Paper
            elevation={0}
            sx={{
              overflow: "hidden",
              position: "relative",
              borderRadius: 5,
              mb: 4,
              minHeight: 290,

              backgroundImage: `
              linear-gradient(
              rgba(9,30,66,.82),
              rgba(9,30,66,.82)
              ),
              url("/images/ai-bg.jpg")
            `,

              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,.18)",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at right,rgba(37,99,235,.25),transparent 60%)",
              }}
            />

            <Stack
              spacing={3}
              sx={{
                position: "relative",
                zIndex: 1,
                color: "#fff",
                p: 5,
              }}
            >
              <Chip
                icon={<AutoAwesomeIcon />}
                label="AI Powered Healthcare Platform"
                sx={{
                  width: "fit-content",
                  bgcolor: "rgba(255,255,255,.15)",
                  color: "#fff",
                  backdropFilter: "blur(10px)",
                }}
              />

              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: {
                    xs: 30,
                    md: 44,
                  },
                }}
              >
                AI Healthcare CRM
              </Typography>

              <Stack
                direction="row"
                spacing={2}
                sx={{ flexWrap: "wrap" }}
              >
                <Chip
                  icon={<PsychologyIcon />}
                  label="Groq AI"
                  color="primary"
                />

                <Chip
                  icon={<LocalHospitalIcon />}
                  label="Healthcare CRM"
                  color="success"
                />

                <Chip
                  icon={<GroupsIcon />}
                  label="HCP Management"
                  color="secondary"
                />
              </Stack>

              <Stack
                direction="row"
                spacing={4}
                sx={{
                  flexWrap: "wrap",
                  mt: 2,
                }}
              >
                <Stack>
                  <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                    1200+
                  </Typography>

                  <Typography sx={{ opacity: .8 }}>
                    Interactions
                  </Typography>
                </Stack>

                <Stack>
                  <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                    420
                  </Typography>

                  <Typography sx={{ opacity: .8 }}>
                    HCP Profiles
                  </Typography>
                </Stack>

                <Stack>
                  <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                    98%
                  </Typography>

                  <Typography sx={{ opacity: .8 }}>
                    AI Accuracy
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </Paper>

          {/* MAIN CONTENT */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "2.3fr 1fr",
              },
              gap: 4,
            }}
          >
            <InteractionForm aiData={aiData} />

            <ChatPanel
              setAiData={(data) => setAiData(data as AiData)}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
}