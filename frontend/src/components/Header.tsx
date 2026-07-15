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

export default function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "#FFFFFF",
        color: "#111827",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          minHeight: 72,
        }}
      >
        {/* Left Side */}
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            sx={{
              bgcolor: "#2563EB",
              width: 42,
              height: 42,
            }}
          >
            <SmartToyIcon />
          </Avatar>

          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#111827",
              }}
            >
              AI CRM
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
              }}
            >
              Healthcare Professional Module
            </Typography>
          </Box>
        </Box>

        {/* Right Side */}
        <Box display="flex" alignItems="center" gap={2}>
          <Chip
            label="AI Enabled"
            color="primary"
            size="small"
          />

          <Avatar
            sx={{
              bgcolor: "#F3F4F6",
              color: "#374151",
            }}
          >
            <AccountCircleIcon />
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}