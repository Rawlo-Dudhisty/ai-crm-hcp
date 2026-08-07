import { useEffect, useState } from "react";
import { saveInteraction } from "../services/interactionService";

import {
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Divider,
  Box,
} from "@mui/material";

const interactionTypes = [
  "Meeting",
  "Phone Call",
  "Video Call",
  "Conference",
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async () => {
    try {
      await saveInteraction(formData);
      alert("Interaction Saved Successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to save interaction");
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Paper
  elevation={0}
  sx={{
    borderRadius: 5,
    p: 4,
    background: "#fff",
    border: "1px solid #E2E8F0",
    boxShadow: "0 20px 40px rgba(15,23,42,.08)",
  }}
>
    
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 3,
          }}
        >
          Interaction Details
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            label="HCP Name"
            name="hcp_name"
            value={formData.hcp_name}
            onChange={handleChange}
          />

          <TextField
            select
            fullWidth
            label="Interaction Type"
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
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />

          <TextField
            fullWidth
            type="time"
            label="Time"
            name="interaction_time"
            value={formData.interaction_time}
            onChange={handleChange}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Attendees"
              name="attendees"
              value={formData.attendees}
              onChange={handleChange}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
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

          <Divider sx={{ gridColumn: "1 / -1" }} />

          <Box
            sx={{
              gridColumn: "1 / -1",
              p: 2,
              border: "1px dashed #CBD5E1",
              borderRadius: 2,
              bgcolor: "#F8FAFC",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700 }}
            >
              🎤 Summarize from Voice Note
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Upload an audio recording to generate an AI summary.
            </Typography>

            <Button
              variant="outlined"
              component="label"
            >
              Upload Audio

              <input
                hidden
                type="file"
                accept="audio/*"
              />
            </Button>
          </Box>
                    {/* Materials Shared */}
          <Box
            sx={{
              gridColumn: "1 / -1",
              display: "flex",
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Materials Shared"
              name="materials_shared"
              value={formData.materials_shared}
              onChange={handleChange}
            />

            <Button
              variant="outlined"
              sx={{
                minWidth: 130,
                textTransform: "none",
              }}
            >
              Search/Add
            </Button>
          </Box>

          {/* Samples Distributed */}
          <Box
            sx={{
              gridColumn: "1 / -1",
              display: "flex",
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Samples Distributed"
              name="samples_distributed"
              value={formData.samples_distributed}
              onChange={handleChange}
            />

            <Button
              variant="outlined"
              sx={{
                minWidth: 130,
                textTransform: "none",
              }}
            >
              Add Sample
            </Button>
          </Box>

          {/* HCP Sentiment */}
          <Box sx={{ gridColumn: "1 / -1" }}>
            <FormLabel sx={{ mb: 1 }}>
              HCP Sentiment
            </FormLabel>

            <RadioGroup
              row
              name="sentiment"
              value={formData.sentiment}
              onChange={handleChange}
            >
              <FormControlLabel
                value="Positive"
                control={<Radio />}
                label="Positive"
              />

              <FormControlLabel
                value="Neutral"
                control={<Radio />}
                label="Neutral"
              />

              <FormControlLabel
                value="Negative"
                control={<Radio />}
                label="Negative"
              />
            </RadioGroup>
          </Box>

          {/* Outcome */}
          <Box sx={{ gridColumn: "1 / -1" }}>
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

          {/* Follow-up */}
          <Box sx={{ gridColumn: "1 / -1" }}>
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

          {/* AI Suggested Follow-up */}
          <Box
            sx={{
              gridColumn: "1 / -1",
              bgcolor: "#EEF6FF",
              border: "1px solid #BFDBFE",
              borderRadius: 2,
              p: 2.5,
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#2563EB",
                mb: 1,
              }}
            >
              🤖 AI Suggested Follow-up
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {formData.follow_up ||
                "AI recommendation will appear here after analysis."}
            </Typography>
          </Box>

          {/* Save Button */}
          <Box sx={{ gridColumn: "1 / -1" }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              type="submit"
              sx={{
                py: 1.6,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 16,
                textTransform: "none",
              }}
            >
              Save Interaction
            </Button>
          </Box>
        </Box>
      </Paper>
    </form>
  );
}