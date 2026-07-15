import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
} from "@mui/material";

import Header from "../components/Header";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

export default function LogInteraction() {
  const [aiData, setAiData] = useState(null);

  return (
    <>
      <Header />

      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#F5F7FB",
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
            Dashboard
          </Link>

          <Typography color="text.primary">
            Log Interaction
          </Typography>
        </Breadcrumbs>

        {/* Page Title */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#111827",
            mb: 0.5,
          }}
        >
          Log HCP Interaction
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
          }}
        >
          Record and manage Healthcare Professional interactions using AI assistance.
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