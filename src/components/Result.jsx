import React from "react";
import {
    Box,
    Button,
    Typography,
    Paper,
    Stack,
    Divider,
    Chip,
    CircularProgress,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import ReplayIcon from "@mui/icons-material/Replay";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import SkipNextIcon from "@mui/icons-material/SkipNext";

const Result = ({ score, totalQuestions, answers, questions, onRestart }) => {
    const percentage = Math.round((score / totalQuestions) * 100);

    const getMessage = () => {
        if (percentage >= 80) return { text: "Shandar! 🏆", color: "#4caf50" };
        if (percentage >= 60) return { text: "Bahut Accha! 👏", color: "#2196f3" };
        if (percentage >= 40) return { text: "Theek Hai! 💪", color: "#ff9800" };
        return { text: "Aur Mehnat Karo! 📚", color: "#f44336" };
    };

    const message = getMessage();

    return (
        <Box sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
            {/* Score Card */}
            <Paper
                elevation={6}
                sx={{
                    p: 5,
                    borderRadius: 4,
                    textAlign: "center",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    mb: 4,
                }}
            >
                <EmojiEventsIcon
                    sx={{
                        fontSize: 70,
                        mb: 2,
                        filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
                    }}
                />
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Quiz Complete!
                </Typography>
                <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
                    {message.text}
                </Typography>

                {/* Circular Score */}
                <Box sx={{ position: "relative", display: "inline-flex", mb: 3 }}>
                    <CircularProgress
                        variant="determinate"
                        value={100}
                        size={150}
                        thickness={4}
                        sx={{ color: "rgba(255,255,255,0.2)", position: "absolute" }}
                    />
                    <CircularProgress
                        variant="determinate"
                        value={percentage}
                        size={150}
                        thickness={4}
                        sx={{ color: "white" }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Typography variant="h3" fontWeight="bold">
                            {percentage}%
                        </Typography>
                    </Box>
                </Box>

                <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 3 }}>
                    <Box>
                        <Typography variant="h4" fontWeight="bold">
                            {score}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                            Sahi ✅
                        </Typography>
                    </Box>
                    <Divider orientation="vertical" flexItem sx={{ bgcolor: "rgba(255,255,255,0.3)" }} />
                    <Box>
                        <Typography variant="h4" fontWeight="bold">
                            {totalQuestions - score}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                            Galat ❌
                        </Typography>
                    </Box>
                    <Divider orientation="vertical" flexItem sx={{ bgcolor: "rgba(255,255,255,0.3)" }} />
                    <Box>
                        <Typography variant="h4" fontWeight="bold">
                            {totalQuestions}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                            Total
                        </Typography>
                    </Box>
                </Stack>

                <Button
                    variant="contained"
                    size="large"
                    onClick={onRestart}
                    startIcon={<ReplayIcon />}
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
                    Dobara Khelo
                </Button>
            </Paper>

            {/* Answer Review */}
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: "#333" }}>
                    📋 Jawab Review
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <Stack spacing={2}>
                    {questions.map((q, index) => {
                        const userAnswer = answers[index];
                        const isCorrect = userAnswer === q.correctAnswer;
                        const isSkipped = userAnswer === null || userAnswer === undefined;

                        return (
                            <Paper
                                key={q.id}
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    borderColor: isSkipped ? "#ff9800" : isCorrect ? "#4caf50" : "#f44336",
                                    borderWidth: 2,
                                    bgcolor: isSkipped
                                        ? "rgba(255, 152, 0, 0.04)"
                                        : isCorrect
                                            ? "rgba(76, 175, 80, 0.04)"
                                            : "rgba(244, 67, 54, 0.04)",
                                }}
                            >
                                <Stack direction="row" alignItems="flex-start" spacing={2}>
                                    <Box sx={{ mt: 0.5 }}>
                                        {isSkipped ? (
                                            <SkipNextIcon sx={{ color: "#ff9800" }} />
                                        ) : isCorrect ? (
                                            <CheckCircleIcon sx={{ color: "#4caf50" }} />
                                        ) : (
                                            <CancelIcon sx={{ color: "#f44336" }} />
                                        )}
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body1" fontWeight="bold" sx={{ mb: 0.5 }}>
                                            Q{index + 1}: {q.question}
                                        </Typography>
                                        <Stack direction="row" spacing={1} flexWrap="wrap">
                                            {isSkipped ? (
                                                <Chip label="Time Up - Skip!" size="small" color="warning" />
                                            ) : (
                                                <Chip
                                                    label={`Tumhara: ${q.options[userAnswer]}`}
                                                    size="small"
                                                    color={isCorrect ? "success" : "error"}
                                                />
                                            )}
                                            {!isCorrect && (
                                                <Chip
                                                    label={`Sahi: ${q.options[q.correctAnswer]}`}
                                                    size="small"
                                                    color="success"
                                                    variant="outlined"
                                                />
                                            )}
                                        </Stack>
                                    </Box>
                                </Stack>
                            </Paper>
                        );
                    })}
                </Stack>
            </Paper>
        </Box>
    );
};

export default Result;
