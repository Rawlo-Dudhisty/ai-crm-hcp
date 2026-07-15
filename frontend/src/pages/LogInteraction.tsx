import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Chip,
  Stack,
} from "@mui/material";

import Header from "../components/Header";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

export default function LogInteraction() {
  const [aiData, setAiData] = useState<any>(null);

  return (
    <>
      <Header />

      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #F8FAFC 0%, #EEF4FF 100%)",
          px: {
            xs: 2,
            md: 4,
            lg: 5,
          },
          py: 4,
        }}
      >
        {/* Breadcrumb */}
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link
            underline="hover"
            color="inherit"
            href="#"
          >
          </Link>
        </Breadcrumbs>

        {/* Title */}
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          sx={{ mb: 1 }}
        >
          <MedicalServicesIcon
            sx={{
              fontSize: 38,
              color: "#2563EB",
            }}
          />

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Log HCP Interaction
          </Typography>

          <Chip
            icon={<AutoAwesomeIcon />}
            label="AI Powered"
            color="primary"
          />
        </Stack>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
            maxWidth: 750,
          }}
        >
        </Typography>

        {/* Main Layout */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "2.3fr 1fr",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <InteractionForm aiData={aiData} />

          <ChatPanel setAiData={setAiData} />
        </Box>
      </Box>
    </>
  );
}