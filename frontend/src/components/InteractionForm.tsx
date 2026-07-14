import { useEffect } from "react";
import { useForm } from "react-hook-form";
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

interface Props {
  aiData: any;
}

export default function InteractionForm({ aiData }: Props) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<InteractionData>();

  useEffect(() => {
    if (aiData) {
      reset({
        hcp_name: aiData.hcp_name || "",
        interaction_type: aiData.interaction_type || "Meeting",
        discussion: aiData.discussion || "",
        sentiment: aiData.sentiment || "",
        outcome: aiData.outcome || "",
        follow_up: aiData.follow_up || "",
      });
    }
  }, [aiData, reset]);

  const onSubmit = async (data: InteractionData) => {
    try {
      await saveInteraction(data);
      alert("Interaction Saved Successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to save interaction");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Paper
        elevation={2}
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          mb={3}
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
            label="HCP Name"
            fullWidth
            {...register("hcp_name")}
          />

          <TextField
            select
            label="Interaction Type"
            fullWidth
            defaultValue="Meeting"
            {...register("interaction_type")}
          >
            {interactionTypes.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Date"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("interaction_date")}
          />

          <TextField
            label="Time"
            type="time"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("interaction_time")}
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Attendees"
              {...register("attendees")}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              multiline
              rows={4}
              fullWidth
              label="Discussion"
              {...register("discussion")}
            />
          </Box>

          <Divider sx={{ gridColumn: "1 / -1" }} />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Typography fontWeight={600}>
              Summarize from Voice Note
            </Typography>

            <Button
              variant="outlined"
              sx={{ mt: 1 }}
            >
              Upload Audio
            </Button>
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Materials Shared"
              {...register("materials_shared")}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Samples Distributed"
              {...register("samples_distributed")}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <FormLabel>
              HCP Sentiment
            </FormLabel>

            <RadioGroup
              row
              {...register("sentiment")}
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

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              multiline
              rows={3}
              fullWidth
              label="Outcome"
              {...register("outcome")}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              multiline
              rows={3}
              fullWidth
              label="Follow-up"
              {...register("follow_up")}
            />
          </Box>

          <Box
            sx={{
              gridColumn: "1 / -1",
              bgcolor: "#EEF6FF",
              borderRadius: 2,
              p: 2,
            }}
          >
            <Typography fontWeight={700}>
              AI Suggested Follow-up
            </Typography>

            <Typography variant="body2">
              {aiData?.follow_up ||
                "AI recommendation will appear here."}
            </Typography>
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              type="submit"
            >
              Save Interaction
            </Button>
          </Box>
        </Box>
      </Paper>
    </form>
  );
}