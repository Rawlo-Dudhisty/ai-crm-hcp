import { useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/chatService";
import { Typography, Box, InputBase, IconButton, Stack, Chip } from "@mui/material";

import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";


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

const quickPrompts = [
  { label: "Log meeting", text: "I met Dr Sharma yesterday and discussed diabetes medicine." },
  { label: "Search HCP", text: "Search Dr Sharma" },
  { label: "Summarize", text: "Summarize interaction" },
];

function TypingIndicator() {
  return (
    <Box
      sx={{
        alignSelf: "flex-start",
        display: "flex",
        gap: 0.7,
        px: 2,
        py: 1.6,
        borderRadius: "20px 20px 20px 6px",
        backgroundColor: "#E9E9EB",
        "& span": {
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#8E8E93",
          animation: "typingBounce 1.3s infinite ease-in-out",
        },
        "& span:nth-of-type(2)": { animationDelay: ".18s" },
        "& span:nth-of-type(3)": { animationDelay: ".36s" },
        "@keyframes typingBounce": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: 0.5 },
          "30%": { transform: "translateY(-5px)", opacity: 1 },
        },
      }}
    >
      <span />
      <span />
      <span />
    </Box>
  );
}

export default function ChatPanel({ setAiData }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi, I'm your AI CRM assistant.

I can log HCP interactions, search healthcare professionals, edit interaction details and generate summaries.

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
  }, [messages, loading]);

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
              (response.form as AiFormData)?.summary ?? "Interaction extracted successfully.",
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
              content: `HCP found

Name: ${result.hcp_name}
Hospital: ${result.hospital}
Specialization: ${result.specialization}
City: ${result.city}`,
            },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: "I couldn't find that HCP.",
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
            content: `Summary\n\n${response.summary ?? "Summary generated successfully."}`,
          },
        ]);
      }

      // Save Interaction
      else if (response.action === "save_interaction") {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Interaction saved successfully.",
          },
        ]);
      }

      // Default
      else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: response.message ?? "Request completed successfully.",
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

  const canSend = message.trim().length > 0 && !loading;

  return (
    <Box
      sx={{
        height: { xs: 640, lg: "calc(100vh - 116px)" },
        minHeight: { lg: 560 },
        maxHeight: { lg: 820 },
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: "28px",
        backgroundColor: "rgba(255,255,255,0.78)",
        backdropFilter: "saturate(180%) blur(30px)",
        WebkitBackdropFilter: "saturate(180%) blur(30px)",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "0 2px 4px rgba(0,0,0,0.03), 0 24px 60px rgba(0,0,0,0.10)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.75,
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "13px",
            display: "grid",
            placeItems: "center",
            color: "#fff",
            background: "linear-gradient(145deg,#BF5AF2 0%,#5E5CE6 50%,#0071E3 100%)",
            boxShadow: "0 6px 16px rgba(94,92,230,.35)",
          }}
        >
          <AutoAwesomeRoundedIcon sx={{ fontSize: 22 }} />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 600, fontSize: 17, letterSpacing: "-0.02em" }}>
            AI Assistant
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
            LangGraph · Groq · FastAPI
          </Typography>
        </Box>

        <Box
          sx={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            bgcolor: "#30D158",
            animation: "pulseDot 2s infinite",
          }}
        />
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 2.5, py: 2.5 }}>
        <Stack spacing={1.25}>
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";

            return (
              <Box
                key={index}
                sx={{
                  alignSelf: isUser ? "flex-end" : "flex-start",
                  maxWidth: "86%",
                  px: 2,
                  py: 1.25,
                  borderRadius: isUser ? "20px 20px 6px 20px" : "20px 20px 20px 6px",
                  backgroundColor: isUser ? "#0A84FF" : "#E9E9EB",
                  color: isUser ? "#fff" : "#1D1D1F",
                  background: isUser
                    ? "linear-gradient(180deg,#2B96FF 0%,#0A7BF5 100%)"
                    : undefined,
                  boxShadow: isUser ? "0 4px 14px rgba(10,132,255,0.28)" : "none",
                  animation: "fadeUp .4s cubic-bezier(.4,0,.2,1)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 15,
                    lineHeight: 1.45,
                    whiteSpace: "pre-line",
                    wordBreak: "break-word",
                  }}
                >
                  {msg.content}
                </Typography>
              </Box>
            );
          })}

          {loading && <TypingIndicator />}

          <div ref={bottomRef}></div>
        </Stack>
      </Box>

      {/* Composer */}
      <Box
        sx={{
          px: 2.5,
          pt: 1.75,
          pb: 2.5,
          borderTop: "1px solid rgba(0,0,0,0.06)",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      >
        <Stack
          direction="row"
          useFlexGap
          sx={{ flexWrap: "wrap", gap: 1, mb: 1.75 }}
        >
          {quickPrompts.map((p) => (
            <Chip
              key={p.label}
              label={p.label}
              clickable
              onClick={() => setMessage(p.text)}
              sx={{
                backgroundColor: "rgba(0,113,227,0.08)",
                color: "primary.main",
                fontSize: 13.5,
                transition: "all .2s ease",
                "&:hover": { backgroundColor: "rgba(0,113,227,0.16)" },
              }}
            />
          ))}
        </Stack>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            pl: 2.25,
            pr: 0.75,
            py: 0.75,
            borderRadius: 980,
            backgroundColor: "rgba(120,120,128,0.10)",
            transition: "all .2s ease",
            "&:focus-within": {
              backgroundColor: "#fff",
              boxShadow: "0 0 0 4px rgba(0,113,227,0.2), inset 0 0 0 1px #0071E3",
            },
          }}
        >
          <InputBase
            fullWidth
            value={message}
            placeholder="Describe today's interaction…"
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) {
                handleSend();
              }
            }}
            sx={{ fontSize: 15.5 }}
          />

          <IconButton
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Send message"
            sx={{
              width: 36,
              height: 36,
              color: "#fff",
              backgroundColor: "#0071E3",
              transition: "all .25s cubic-bezier(.34,1.56,.64,1)",
              "&:hover": { backgroundColor: "#0077ED", transform: "scale(1.08)" },
              "&.Mui-disabled": { backgroundColor: "rgba(120,120,128,0.25)", color: "#fff" },
            }}
          >
            <ArrowUpwardRoundedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
