import { AppBar, Toolbar, Typography, Box, Avatar } from "@mui/material";
import MonitorHeartRoundedIcon from "@mui/icons-material/MonitorHeartRounded";

export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(245,245,247,0.72)",
        backdropFilter: "saturate(180%) blur(24px)",
        WebkitBackdropFilter: "saturate(180%) blur(24px)",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        color: "text.primary",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 56, md: 60 },
          px: { xs: 2, md: 4 },
          maxWidth: 1480,
          width: "100%",
          mx: "auto",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: "10px",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              background: "linear-gradient(145deg,#4DA3FF 0%,#0071E3 55%,#5E5CE6 100%)",
              boxShadow: "0 4px 12px rgba(0,113,227,.35), inset 0 1px 0 rgba(255,255,255,.35)",
            }}
          >
            <MonitorHeartRoundedIcon sx={{ fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em" }}>
            AI CRM
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1.5, md: 2.5 } }}>
          <Typography
            sx={{
              fontSize: 13,
              color: "text.secondary",
              display: { xs: "none", sm: "block" },
            }}
          >
            {today}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 1.5,
              py: 0.6,
              borderRadius: 980,
              backgroundColor: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "#30D158",
                animation: "pulseDot 2s infinite",
              }}
            />
            <Typography sx={{ fontSize: 12.5, fontWeight: 500 }}>AI Online</Typography>
          </Box>

          <Avatar
            sx={{
              width: 34,
              height: 34,
              fontSize: 13,
              fontWeight: 600,
              color: "#fff",
              background: "linear-gradient(145deg,#8E8E93,#636366)",
            }}
          >
            RD
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
