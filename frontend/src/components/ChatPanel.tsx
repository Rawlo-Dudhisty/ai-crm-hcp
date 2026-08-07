import { useEffect, useRef, useState } from "react";

import {
  Paper,
  Typography,
  Box,
  Avatar,
  TextField,
  Button,
  Stack,
  CircularProgress,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import SendIcon from "@mui/icons-material/Send";

import { sendMessage } from "../services/chatService";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AiFormData {
  summary?: string;
  [key: string]: unknown;
}

interface AiEditData {
  edit: true;
  field: string;
  value: string;
}

type AiData = AiFormData | AiEditData;

interface HcpSearchResult {
  success: boolean;
  hcp_name?: string;
  hospital?: string;
  specialization?: string;
  city?: string;
  [key: string]: unknown;
}
interface Props {
  setAiData: (data: AiData) => void;
}

export default function ChatPanel({ setAiData }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `👋 Welcome to AI CRM Assistant

I can help you:

• Log HCP interactions
• Search Healthcare Professionals
• Edit interaction details
• Generate AI summaries

Describe today's meeting to begin.`,
    },
  ]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await sendMessage(userMessage);

      console.log(response);

      if (response.action === "fill_form") {
        setAiData(response.form as AiData);

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              (response.form as AiFormData)?.summary ??
              "Interaction extracted successfully.",
          },
        ]);
      } else if (response.action === "edit_field") {
        setAiData({
          edit: true,
          field: response.field ?? "",
          value: response.value ?? "",
        });

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Updated ${response.field} successfully.`,
          },
        ]);
      } // Search HCP
else if (response.action === "search_hcp") {
  const result = response.result as HcpSearchResult | undefined;

  if (result?.success) {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: `✅ HCP Found

👨‍⚕️ Name: ${result.hcp_name}

🏥 Hospital: ${result.hospital}

🩺 Specialization: ${result.specialization}

📍 City: ${result.city}`,
      },
    ]);
  } else {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "❌ HCP not found.",
      },
    ]);
  }
}

// Summary
else if (response.action === "generate_summary") {
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content:
        `📝 Summary\n\n${response.summary ?? "Summary generated successfully."}`,
    },
  ]);
}

// Save Interaction
else if (response.action === "save_interaction") {
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content:
        "✅ Interaction saved successfully.",
    },
  ]);
}

// Default
else {
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content:
        response.message ??
        "Request completed successfully.",
    },
  ]);
}
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to contact AI server.",
        },
      ]);
    }

    setLoading(false);
  };

    return (
    <Paper
      elevation={1}
      sx={{
        height: 760,
        borderRadius: 3,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: "1px solid #E5E7EB",
        bgcolor: "#FFFFFF",
      }}
    >
      {/* Header */}
      <Box
  sx={{
    p: 2.5,
    background: "linear-gradient(135deg,#2563EB,#1E40AF)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    gap: 2,
  }}
>
  <Avatar
    sx={{
      bgcolor: "rgba(255,255,255,.2)",
      backdropFilter: "blur(10px)",
    }}
  >
    <SmartToyIcon />
  </Avatar>

  <Box sx={{ flex: 1 }}>
    <Typography variant="h6" sx={{ fontWeight: 700 }}>
      AI Healthcare Assistant
    </Typography>

    <Typography sx={{ fontSize: 13, opacity: 0.8 }}>
      LangGraph • Groq AI • FastAPI
    </Typography>
  </Box>

  <Chip
    label="Online"
    sx={{
      bgcolor: "#22C55E",
      color: "#fff",
      fontWeight: 600,
    }}
  />
</Box>

      {/* Chat */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
          background:"linear-gradient(180deg,#F8FAFC,#EEF5FF)",
        }}
      >
        <Stack spacing={2}>
          {messages.map((msg, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent:
                  msg.role === "user"
                    ? "flex-end"
                    : "flex-start",
                gap: 2,
              }}
            >
              {msg.role === "assistant" && (
                <Avatar sx={{ bgcolor: "#2563EB" }}>
                  <SmartToyIcon />
                </Avatar>
              )}

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius:4,
                  boxShadow:"0 8px 25px rgba(0,0,0,.08)",
                  maxWidth: 320,
                  border:
                    msg.role === "assistant"
                      ? "1px solid #E5E7EB"
                      : "none",
                  bgcolor:
                    msg.role === "assistant"
                      ? "#FFFFFF"
                      : "#2563EB",
                  color:
                    msg.role === "assistant"
                      ? "#111827"
                      : "#FFFFFF",
                }}
              >
                <Typography variant="body2">
                  {msg.content}
                </Typography>
              </Paper>

              {msg.role === "user" && (
                <Avatar>
                  <PersonIcon />
                </Avatar>
              )}
            </Box>
          ))}

          {loading && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <CircularProgress size={18} />

              <Typography>
                AI is analyzing your interaction...
              </Typography>
            </Box>
          )}

          <div ref={bottomRef}></div>
        </Stack>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          borderTop: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
          p: 2,
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
        >
          Quick Prompts
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            flexWrap: "wrap",
            gap: 1,
            my: 1,
  }}
        >
          <Chip
            label="Log Meeting"
            clickable
            onClick={() =>
              setMessage(
                "I met Dr Sharma yesterday and discussed diabetes medicine."
              )
            }
          />

          <Chip
            label="Search HCP"
            clickable
            onClick={() =>
              setMessage("Search Dr Sharma")
            }
          />

          <Chip
            label="Summarize"
            clickable
            onClick={() =>
              setMessage("Summarize interaction")
            }
          />
        </Stack>

        <Stack
          direction="row"
          spacing={2}
        >
          <TextField
            fullWidth
            size="small"
            value={message}
            placeholder="Describe today's interaction..."
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !loading
              ) {
                handleSend();
              }
            }}
          />

          <Button
            variant="contained"
            disabled={loading}
            onClick={handleSend}
            sx={{
              minWidth: 120,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
            startIcon={<SendIcon />}
          >
            Send
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}