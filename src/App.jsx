import React, { useState, useEffect, useRef } from "react";
import { Container, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Welcome from "./components/Welcome";
import Question from "./components/Question";
import Result from "./components/Result";
import questions from "./data/questions";

const theme = createTheme({
  typography: {
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
  },
  palette: {
    background: {
      default: "#f0f2f5",
    },
  },
});

const TIMER_SECONDS = 30;

const App = () => {
  const [screen, setScreen] = useState("welcome"); // welcome | quiz | result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const timeUpHandled = useRef(false);

  // Timer countdown
  useEffect(() => {
    if (screen !== "quiz" || selectedAnswer !== null || timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0 && !timeUpHandled.current) {
          timeUpHandled.current = true;
          // Use setTimeout to avoid setState in effect synchronously
          setTimeout(() => {
            setShowExplanation(true);
            setAnswers((a) => [...a, null]);
          }, 0);
        }
        return next;
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [screen, timeLeft, selectedAnswer]);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(TIMER_SECONDS);
    timeUpHandled.current = false;
  };

  const handleSelectAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);

    const isCorrect = index === questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setAnswers((prev) => [...prev, index]);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(TIMER_SECONDS);
      timeUpHandled.current = false;
    } else {
      setScreen("result");
    }
  };

  const handleRestart = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    timeUpHandled.current = false;
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(TIMER_SECONDS);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        {screen === "welcome" && (
          <Welcome onStart={handleStart} totalQuestions={questions.length} />
        )}

        {screen === "quiz" && (
          <Question
            question={questions[currentQuestion]}
            currentIndex={currentQuestion}
            totalQuestions={questions.length}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={handleSelectAnswer}
            onNext={handleNext}
            timeLeft={timeLeft}
            showExplanation={showExplanation}
          />
        )}

        {screen === "result" && (
          <Result
            score={score}
            totalQuestions={questions.length}
            answers={answers}
            questions={questions}
            onRestart={handleRestart}
          />
        )}
      </Container>
    </ThemeProvider>
  );
};

export default App;