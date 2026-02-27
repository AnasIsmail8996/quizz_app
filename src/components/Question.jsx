import React from "react";
import {
    Box,
    Button,
    Typography,
    Paper,
    LinearProgress,
    Chip,
    Stack,
    Fade,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import TimerIcon from "@mui/icons-material/Timer";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const Question = ({
    question,
    currentIndex,
    totalQuestions,
    selectedAnswer,
    onSelectAnswer,
    onNext,
    timeLeft,
    showExplanation,
}) => {
    const progress = ((currentIndex + 1) / totalQuestions) * 100;

    const getOptionStyle = (index) => {
        if (selectedAnswer === null) {
            return {
                border: "2px solid #e0e0e0",
                bgcolor: "white",
                color: "#333",
                "&:hover": {
                    border: "2px solid #764ba2",
                    bgcolor: "rgba(118, 75, 162, 0.05)",
                },
            };
        }

        if (index === question.correctAnswer) {
            return {
                border: "2px solid #4caf50",
                bgcolor: "rgba(76, 175, 80, 0.1)",
                color: "#2e7d32",
            };
        }

        if (index === selectedAnswer && index !== question.correctAnswer) {
            return {
                border: "2px solid #f44336",
                bgcolor: "rgba(244, 67, 54, 0.1)",
                color: "#c62828",
            };
        }

        return {
            border: "2px solid #e0e0e0",
            bgcolor: "#f5f5f5",
            color: "#999",
        };
    };

    const getTimerColor = () => {
        if (timeLeft > 20) return "#4caf50";
        if (timeLeft > 10) return "#ff9800";
        return "#f44336";
    };

    return (
        <Box sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
            {/* Progress Bar */}
            <Box sx={{ mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary" fontWeight="bold">
                        Question {currentIndex + 1} / {totalQuestions}
                    </Typography>
                    <Chip
                        icon={<TimerIcon sx={{ color: `${getTimerColor()} !important` }} />}
                        label={`${timeLeft}s`}
                        size="small"
                        sx={{
                            fontWeight: "bold",
                            color: getTimerColor(),
                            borderColor: getTimerColor(),
                            animation: timeLeft <= 5 ? "pulse 1s infinite" : "none",
                            "@keyframes pulse": {
                                "0%": { transform: "scale(1)" },
                                "50%": { transform: "scale(1.1)" },
                                "100%": { transform: "scale(1)" },
                            },
                        }}
                        variant="outlined"
                    />
                </Stack>
                <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: "#e0e0e0",
                        "& .MuiLinearProgress-bar": {
                            borderRadius: 4,
                            background: "linear-gradient(90deg, #667eea, #764ba2)",
                        },
                    }}
                />
            </Box>

            {/* Question Card */}
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 3 }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: "#333" }}>
                    {question.question}
                </Typography>

                {/* Options */}
                <Stack spacing={2}>
                    {question.options.map((option, index) => (
                        <Fade in key={index} timeout={300 + index * 150}>
                            <Button
                                fullWidth
                                onClick={() => onSelectAnswer(index)}
                                disabled={selectedAnswer !== null}
                                sx={{
                                    justifyContent: "flex-start",
                                    textTransform: "none",
                                    py: 1.5,
                                    px: 3,
                                    borderRadius: 2,
                                    fontSize: "1rem",
                                    fontWeight: 500,
                                    transition: "all 0.3s ease",
                                    ...getOptionStyle(index),
                                }}
                            >
                                <Chip
                                    label={String.fromCharCode(65 + index)}
                                    size="small"
                                    sx={{
                                        mr: 2,
                                        fontWeight: "bold",
                                        minWidth: 32,
                                        bgcolor:
                                            selectedAnswer !== null && index === question.correctAnswer
                                                ? "#4caf50"
                                                : selectedAnswer === index && index !== question.correctAnswer
                                                    ? "#f44336"
                                                    : "#764ba2",
                                        color: "white",
                                    }}
                                />
                                {option}
                                {selectedAnswer !== null && index === question.correctAnswer && (
                                    <CheckCircleIcon sx={{ ml: "auto", color: "#4caf50" }} />
                                )}
                                {selectedAnswer !== null &&
                                    index === selectedAnswer &&
                                    index !== question.correctAnswer && (
                                        <CancelIcon sx={{ ml: "auto", color: "#f44336" }} />
                                    )}
                            </Button>
                        </Fade>
                    ))}
                </Stack>
            </Paper>

            {/* Explanation */}
            {showExplanation && (
                <Fade in timeout={500}>
                    <Paper
                        elevation={2}
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            mb: 3,
                            bgcolor: selectedAnswer === question.correctAnswer
                                ? "rgba(76, 175, 80, 0.08)"
                                : "rgba(244, 67, 54, 0.08)",
                            borderLeft: `4px solid ${selectedAnswer === question.correctAnswer ? "#4caf50" : "#f44336"
                                }`,
                        }}
                    >
                        <Typography variant="body1" fontWeight="bold" sx={{ mb: 0.5 }}>
                            {selectedAnswer === question.correctAnswer ? "✅ Sahi Jawab!" : "❌ Galat Jawab!"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {question.explanation}
                        </Typography>
                    </Paper>
                </Fade>
            )}

            {/* Next Button */}
            {selectedAnswer !== null && (
                <Fade in timeout={400}>
                    <Box sx={{ textAlign: "center" }}>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={onNext}
                            endIcon={<NavigateNextIcon />}
                            sx={{
                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                fontWeight: "bold",
                                px: 4,
                                py: 1.5,
                                borderRadius: 3,
                                fontSize: "1rem",
                                "&:hover": {
                                    transform: "scale(1.05)",
                                },
                                transition: "all 0.3s ease",
                            }}
                        >
                            {currentIndex === totalQuestions - 1 ? "Result Dekho" : "Agla Question"}
                        </Button>
                    </Box>
                </Fade>
            )}
        </Box>
    );
};

export default Question;
