import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <AppBar
      position="fixed" // Changed from sticky to fixed for perfect dashboard docking
      elevation={0}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1, // Ensures header stays above the sidebar
        background:
          "linear-gradient(135deg,#2563EB 0%,#1D4ED8 50%,#1E3A8A 100%)",
        color: "#FFFFFF",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 15px 40px rgba(37,99,235,.22)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: 82,
          px: {
            xs: 2,
            md: 4,
          },
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 54,
              height: 54,
              bgcolor: "rgba(255,255,255,.15)",
              border: "1px solid rgba(255,255,255,.25)",
              boxShadow:
                "0 0 20px rgba(255,255,255,.12)",
            }}
          >
            <SmartToyIcon
              sx={{
                fontSize: 30,
              }}
            />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 1,
                lineHeight: 1.1,
              }}
            >
              AI CRM
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                opacity: .9,
              }}
            >
              Healthcare Professional Interaction Management
            </Typography>

            <Typography
              sx={{
                fontSize: 11,
                opacity: .75,
              }}
            >
              AI Powered CRM • Version 1.0
            </Typography>
          </Box>
        </Box>

        {/* Right */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              opacity: .85,
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            {today}
          </Typography>

          <Chip
            icon={<AutoAwesomeIcon />}
            label="AI Online"
            sx={{
              bgcolor: "rgba(255,255,255,.15)",
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,.2)",
              fontWeight: 700,

              "& .MuiChip-icon": {
                color: "#4ADE80",
              },
            }}
          />

          <Avatar
            sx={{
              width: 46,
              height: 46,
              bgcolor: "#FFFFFF",
              color: "#2563EB",
              fontWeight: 800,
            }}
          >
            RD
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}