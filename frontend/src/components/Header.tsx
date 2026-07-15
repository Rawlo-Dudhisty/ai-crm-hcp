import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

export default function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background:
          "linear-gradient(90deg, #2563EB 0%, #1D4ED8 50%, #1E40AF 100%)",
        color: "#FFFFFF",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          minHeight: 72,
        }}
      >
        {/* Left */}
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.15)",
              width: 46,
              height: 46,
            }}
          >
            <SmartToyIcon />
          </Avatar>

          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              AI CRM
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.85)",
              }}
            >
              Healthcare Professional Module
            </Typography>
          </Box>
        </Box>

        {/* Right */}
        <Box display="flex" alignItems="center" gap={2}>
          <Chip
            icon={<AutoAwesomeIcon />}
            label="AI Enabled"
            sx={{
              bgcolor: "#FFFFFF",
              color: "#2563EB",
              fontWeight: 600,
            }}
          />

          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.15)",
              color: "#FFFFFF",
            }}
          >
            <AccountCircleIcon />
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}