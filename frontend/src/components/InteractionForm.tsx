import { useEffect, useState } from "react";
import { saveInteraction } from "../services/interactionService";

import {
  Typography,
  TextField,
  MenuItem,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  Box,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import MicRoundedIcon from "@mui/icons-material/MicRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

const interactionTypes = ["Meeting", "Phone Call", "Video Call", "Conference"];

const sentiments = [
  { value: "Positive", color: "#248A3D" },
  { value: "Neutral", color: "#6E6E73" },
  { value: "Negative", color: "#D70015" },
];

interface InteractionData {
  [key: string]: string;
  hcp_name: string;
  interaction_type: string;
  interaction_date: string;
  interaction_time: string;
  attendees: string;
  discussion: string;
  materials_shared: string;
  samples_distributed: string;
  sentiment: string;
  outcome: string;
  follow_up: string;
}

type AiData = Partial<InteractionData> & {
  edit?: boolean;
  field?: keyof InteractionData;
  value?: string;
};

interface Props {
  aiData?: AiData | null;
}

/** An iOS "inset grouped" card with a small title above it. */
function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ mb: 3.5 }}>
      <Box sx={{ px: 1, mb: 1.25 }}>
        <Typography sx={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.025em" }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.25 }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          p: { xs: 2.5, md: 3.5 },
          borderRadius: "24px",
          backgroundColor: "#fff",
          border: "1px solid rgba(0,0,0,0.05)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.03), 0 12px 36px rgba(0,0,0,0.05)",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2.25,
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

const full = { gridColumn: "1 / -1" } as const;

export default function InteractionForm({ aiData }: Props) {
  const [formData, setFormData] = useState<InteractionData>({
    hcp_name: "",
    interaction_type: "Meeting",
    interaction_date: "",
    interaction_time: "",
    attendees: "",
    discussion: "",
    materials_shared: "",
    samples_distributed: "",
    sentiment: "",
    outcome: "",
    follow_up: "",
  });

  const [saving, setSaving] = useState(false);
  const [audioName, setAudioName] = useState("");
  const [toast, setToast] = useState<{
    open: boolean;
    severity: "success" | "error";
    message: string;
  }>({ open: false, severity: "success", message: "" });

  useEffect(() => {
    if (!aiData) return;

    // Avoid synchronous setState in effect to prevent cascading renders
    // schedule update asynchronously
    if (aiData.edit && aiData.field) {
      const { field, value } = aiData;

      setTimeout(() => {
        setFormData((prev) => ({
          ...prev,
          [field]: value ?? "",
        }));
      }, 0);
      return;
    }

    setTimeout(() => {
      setFormData((prev) => {
        const newData: InteractionData = { ...prev };

        // copy over provided aiData fields, defaulting undefined to empty string
        Object.keys(aiData).forEach((key) => {
          const k = key as keyof InteractionData;
          const v = (aiData as Partial<InteractionData>)[k];
          if (v === undefined) {
            newData[k] = "";
          } else {
            newData[k] = v;
          }
        });

        return newData;
      });
    }, 0);
  }, [aiData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async () => {
    setSaving(true);
    try {
      await saveInteraction(formData);
      setToast({ open: true, severity: "success", message: "Interaction saved successfully" });
    } catch (err) {
      console.error(err);
      setToast({ open: true, severity: "error", message: "Failed to save interaction" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Section title="Who & when" subtitle="The basics of this interaction.">
        <TextField
          fullWidth
          label="HCP name"
          name="hcp_name"
          value={formData.hcp_name}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          label="Interaction type"
          name="interaction_type"
          value={formData.interaction_type}
          onChange={handleChange}
        >
          {interactionTypes.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          type="date"
          label="Date"
          name="interaction_date"
          value={formData.interaction_date}
          onChange={handleChange}
          slotProps={{ inputLabel: { shrink: true } }}
        />

        <TextField
          fullWidth
          type="time"
          label="Time"
          name="interaction_time"
          value={formData.interaction_time}
          onChange={handleChange}
          slotProps={{ inputLabel: { shrink: true } }}
        />

        <Box sx={full}>
          <TextField
            fullWidth
            label="Attendees"
            name="attendees"
            value={formData.attendees}
            onChange={handleChange}
          />
        </Box>
      </Section>

      <Section title="The conversation" subtitle="What was discussed, in your own words.">
        <Box sx={full}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Discussion"
            name="discussion"
            value={formData.discussion}
            onChange={handleChange}
          />
        </Box>

        {/* Voice note */}
        <Box
          sx={{
            ...full,
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
            p: 2.25,
            borderRadius: "18px",
            border: "1.5px dashed rgba(0,113,227,0.35)",
            backgroundColor: "rgba(0,113,227,0.04)",
            transition: "all .25s ease",
            "&:hover": {
              backgroundColor: "rgba(0,113,227,0.07)",
              borderColor: "rgba(0,113,227,0.6)",
            },
          }}
        >
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: "14px",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              background: "linear-gradient(145deg,#4DA3FF,#0071E3)",
              boxShadow: "0 6px 16px rgba(0,113,227,.3)",
            }}
          >
            <MicRoundedIcon />
          </Box>

          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
              Summarize from a voice note
            </Typography>
            <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
              {audioName || "Upload an audio recording to generate an AI summary."}
            </Typography>
          </Box>

          <Button variant="outlined" component="label" startIcon={<AttachFileIcon />}>
            Upload audio
            <input
              hidden
              type="file"
              accept="audio/*"
              onChange={(e) => setAudioName(e.target.files?.[0]?.name ?? "")}
            />
          </Button>
        </Box>
      </Section>

      <Section title="Materials & samples" subtitle="Anything you shared or handed over.">
        <Box sx={{ ...full, display: "flex", gap: 1.5 }}>
          <TextField
            fullWidth
            label="Materials shared"
            name="materials_shared"
            value={formData.materials_shared}
            onChange={handleChange}
          />
          <Button variant="outlined" sx={{ minWidth: 130, whiteSpace: "nowrap" }}>
            Search / Add
          </Button>
        </Box>

        <Box sx={{ ...full, display: "flex", gap: 1.5 }}>
          <TextField
            fullWidth
            label="Samples distributed"
            name="samples_distributed"
            value={formData.samples_distributed}
            onChange={handleChange}
          />
          <Button variant="outlined" sx={{ minWidth: 130, whiteSpace: "nowrap" }}>
            Add sample
          </Button>
        </Box>
      </Section>

      <Section title="Outcome" subtitle="How it went and what happens next.">
        <Box sx={full}>
          <Typography sx={{ fontSize: 14, fontWeight: 500, color: "text.secondary", mb: 1 }}>
            HCP sentiment
          </Typography>

          <ToggleButtonGroup
            exclusive
            fullWidth
            value={formData.sentiment || null}
            onChange={(_, value: string | null) => {
              if (value !== null) setFormData((prev) => ({ ...prev, sentiment: value }));
            }}
          >
            {sentiments.map((s) => (
              <ToggleButton
                key={s.value}
                value={s.value}
                sx={{ "&.Mui-selected": { color: s.color, fontWeight: 600 } }}
              >
                {s.value}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        <Box sx={full}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Outcome"
            name="outcome"
            value={formData.outcome}
            onChange={handleChange}
          />
        </Box>

        <Box sx={full}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Follow-up"
            name="follow_up"
            value={formData.follow_up}
            onChange={handleChange}
          />
        </Box>

        {/* AI suggestion */}
        <Box
          sx={{
            ...full,
            position: "relative",
            overflow: "hidden",
            p: 2.5,
            borderRadius: "18px",
            background:
              "linear-gradient(135deg,rgba(0,113,227,0.08) 0%,rgba(94,92,230,0.10) 55%,rgba(191,90,242,0.10) 100%)",
            border: "1px solid rgba(94,92,230,0.16)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
            <AutoAwesomeRoundedIcon sx={{ fontSize: 18, color: "#5E5CE6" }} />
            <Typography sx={{ fontWeight: 600, fontSize: 15, color: "#5E5CE6" }}>
              AI suggested follow-up
            </Typography>
          </Box>

          <Typography sx={{ fontSize: 15, color: "text.secondary", lineHeight: 1.5 }}>
            {formData.follow_up || "AI recommendation will appear here after analysis."}
          </Typography>
        </Box>
      </Section>

      <Button
        fullWidth
        type="submit"
        variant="contained"
        size="large"
        disabled={saving}
        startIcon={
          saving ? (
            <CircularProgress size={18} color="inherit" />
          ) : (
            <CheckCircleRoundedIcon />
          )
        }
        sx={{
          py: 1.75,
          fontSize: 17,
          fontWeight: 600,
          boxShadow: "0 10px 28px rgba(0,113,227,0.32)",
          "&:hover": { boxShadow: "0 14px 34px rgba(0,113,227,0.42)" },
        }}
      >
        {saving ? "Saving…" : "Save interaction"}
      </Button>

      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ borderRadius: "14px", fontWeight: 500, boxShadow: "0 12px 40px rgba(0,0,0,0.2)" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </form>
  );
}
