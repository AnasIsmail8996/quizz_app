import React from "react";
import {
    Box,
    Button,
    Typography,
    Paper,
    Chip,
    Stack,
} from "@mui/material";
import QuizIcon from "@mui/icons-material/Quiz";
import TimerIcon from "@mui/icons-material/Timer";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const Welcome = ({ onStart, totalQuestions }) => {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "80vh",
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    p: 5,
                    borderRadius: 4,
                    maxWidth: 500,
                    width: "100%",
                    textAlign: "center",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                }}
            >
                <QuizIcon sx={{ fontSize: 80, mb: 2, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }} />
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Quiz App
                </Typography>
                <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
                    Apna web development knowledge test karo!
                </Typography>

                <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4 }}>
                    <Chip
                        icon={<QuizIcon sx={{ color: "white !important" }} />}
                        label={`${totalQuestions} Questions`}
                        sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white", fontWeight: "bold" }}
                    />
                    <Chip
                        icon={<TimerIcon sx={{ color: "white !important" }} />}
                        label="30s / Question"
                        sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white", fontWeight: "bold" }}
                    />
                    <Chip
                        icon={<EmojiEventsIcon sx={{ color: "white !important" }} />}
                        label="Score Track"
                        sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white", fontWeight: "bold" }}
                    />
                </Stack>

                <Button
                    variant="contained"
                    size="large"
                    onClick={onStart}
                    startIcon={<PlayArrowIcon />}
                    sx={{
                        bgcolor: "white",
                        color: "#764ba2",
                        fontWeight: "bold",
                        fontSize: "1.1rem",
                        px: 5,
                        py: 1.5,
                        borderRadius: 3,
                        "&:hover": {
                            bgcolor: "rgba(255,255,255,0.9)",
                            transform: "scale(1.05)",
                        },
                        transition: "all 0.3s ease",
                    }}
                >
                    Quiz Shuru Karo
                </Button>
            </Paper>
        </Box>
    );
};

export default Welcome;
