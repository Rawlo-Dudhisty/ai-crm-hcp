import { useState } from "react";
import { Box, Typography } from "@mui/material";

import Header from "../components/Header";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

export default function LogInteraction() {
  const [aiData, setAiData] = useState<any>(null);

  return (
    <>
      <Header />

      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          backgroundColor: "#f5f7fb",
          px: 4,
          py: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 4,
            textAlign: "center",
          }}
        >
          Log HCP Interaction
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            width: "100%",
            alignItems: "flex-start",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
          }}
        >
          {/* Left Side */}
          <Box
            sx={{
              flex: 7,
            }}
          >
            <InteractionForm aiData={aiData} />
          </Box>

          {/* Right Side */}
          <Box
            sx={{
              flex: 3,
              minWidth: 380,
            }}
          >
            <ChatPanel setAiData={setAiData} />
          </Box>
        </Box>
      </Box>
    </>
  );
}