import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "#ffffff",
        color: "#111827",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar>
        <Typography
            variant="h6"
            sx={{ fontWeight: 700 }}
            
        >
          AI CRM • HCP Module
        </Typography>
      </Toolbar>
    </AppBar>
  );
}