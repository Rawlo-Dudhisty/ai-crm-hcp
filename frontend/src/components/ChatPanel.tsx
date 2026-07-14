import { useState } from "react";
import {
  Paper,
  Typography,
  Box,
  Avatar,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";

import { sendMessage } from "../services/chatService";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  setAiData: (data: any) => void;
}

export default function ChatPanel({ setAiData }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello 👋 Describe today's interaction with the HCP.",
    },
  ]);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await sendMessage(message);

      // ⭐ Automatically fill the form
      if (response.action === "fill_form") {
        setAiData(response.form);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.form?.summary || "Interaction processed successfully.",
        },
      ]);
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

    setMessage("");
    setLoading(false);
  };

  return (
    <Paper
      sx={{
        height: "100%",
        minHeight: 700,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #ECECEC",
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          AI Assistant
        </Typography>

        <Typography variant="body2">
          Log interactions naturally
        </Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
        }}
      >
        <Stack spacing={2}>
          {messages.map((msg, index) => (
            <Box
              key={index}
              display="flex"
              justifyContent={
                msg.role === "user"
                  ? "flex-end"
                  : "flex-start"
              }
              gap={2}
            >
              {msg.role === "assistant" && (
                <Avatar sx={{ bgcolor: "#2563EB" }}>
                  <SmartToyIcon />
                </Avatar>
              )}

              <Paper
                sx={{
                  p: 2,
                  borderRadius: 3,
                  maxWidth: 320,
                  bgcolor:
                    msg.role === "assistant"
                      ? "#F5F7FB"
                      : "#2563EB",
                  color:
                    msg.role === "assistant"
                      ? "black"
                      : "white",
                }}
              >
                <Typography>{msg.content}</Typography>
              </Paper>

              {msg.role === "user" && (
                <Avatar>
                  <PersonIcon />
                </Avatar>
              )}
            </Box>
          ))}

          {loading && (
            <Box display="flex" justifyContent="center">
              <CircularProgress size={24} />
            </Box>
          )}
        </Stack>
      </Box>

      <Box
        sx={{
          p: 2,
          borderTop: "1px solid #ECECEC",
        }}
      >
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            value={message}
            placeholder="Describe your interaction..."
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <Button
            variant="contained"
            onClick={handleSend}
            disabled={loading}
          >
            Send
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}