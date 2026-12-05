import React, { useEffect, useRef, useState } from 'react';
import {
  alpha,
  Box,
  Button,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  LinearProgress,
  Link,
  Radio,
  RadioGroup,
  Typography,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router';

// Guides that cover what the questions ask about (bleeding gums, sugar, breath).
const QUIZ_GUIDES = [
  { label: 'Gum disease: early signs and prevention', to: '/learn/gum-disease' },
  { label: 'Cavities and how to avoid them', to: '/learn/cavities' },
  { label: 'Bad breath: the dental connection', to: '/learn/bad-breath' },
];

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswers: string[];
}

interface UserAnswers {
  [questionId: string]: string;
}

const CHECK_IN_QUESTIONS = [
  {
    q: 'How many times a day do you brush your teeth?',
    a: ['Once', 'Twice', 'More than twice'],
    correct: ['Twice', 'More than twice'],
  },
  {
    q: 'Do you clean between your teeth with floss or interdental brushes each day?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'How often do you book a routine dental check-up?',
    a: ['Yearly', 'Every few years', 'Never'],
    correct: ['Yearly'],
  },
  {
    q: 'Do you eat sugary snacks often between meals?',
    a: ['Yes', 'Sometimes', 'No'],
    correct: ['No'],
  },
  {
    q: 'Do you drink soft drinks or sweetened beverages regularly?',
    a: ['Yes', 'No'],
    correct: ['No'],
  },
  {
    q: 'How long do you usually brush your teeth each time?',
    a: ['Less than 1 minute', '1 to 2 minutes', '2 minutes or more'],
    correct: ['1 to 2 minutes', '2 minutes or more'],
  },
  {
    q: 'Do your gums bleed when you brush or floss?',
    a: ['Yes', 'No'],
    correct: ['No'],
  },
  {
    q: 'Do you brush your teeth before going to sleep each night?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'If you have children, do they follow a daily brushing routine?',
    a: ['Yes', 'No', "I don't have children"],
    correct: ['Yes', "I don't have children"],
  },
  {
    q: 'When was your last dental check-up?',
    a: ['Within the last 6 months', 'About a year ago', 'More than a year ago'],
    correct: ['Within the last 6 months'],
  },
  {
    q: 'Do you check your teeth and gums regularly for plaque build-up or changes?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'What type of toothbrush do you use most often?',
    a: ['Manual', 'Electric', 'Other'],
    correct: ['Electric'],
  },
  {
    q: 'Do you use a fluoride or dentist-recommended mouthwash as part of your routine?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'Do you rinse with water or brush after meals when you can?',
    a: ['Yes', 'Sometimes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'Have you ever needed a filling for a cavity?',
    a: ['Yes', 'No'],
    correct: ['No'],
  },
  {
    q: 'Do you include calcium-rich foods such as dairy or fortified alternatives in your diet?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'Do you often notice persistent bad breath?',
    a: ['Yes', 'No'],
    correct: ['No'],
  },
  {
    q: 'Do you drink tap water regularly throughout the day?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
  {
    q: 'Do you clench or grind your teeth while sleeping?',
    a: ['Yes', 'No', "I'm not sure"],
    correct: ['No'],
  },
  {
    q: 'Do you replace your toothbrush or brush head every 3 months?',
    a: ['Yes', 'No'],
    correct: ['Yes'],
  },
];

const quizQuestions: QuizQuestion[] = CHECK_IN_QUESTIONS.map((item, index) => ({
  id: `q${index + 1}`,
  question: item.q,
  options: item.a,
  correctAnswers: item.correct,
}));

const OPTION_TRANSITION =
  'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Quiz: 20-question oral health habit check-in. Answers stay entirely in the
 * browser with no account required, and the summary links straight to guides
 * and local clinic booking.
 */
const Quiz: React.FC = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [showResults, setShowResults] = useState<boolean>(false);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOptionSelect = (questionId: string, answer: string) => {
    setUserAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: answer,
    }));

    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }

    if (questionId === quizQuestions[currentQuestionIndex].id) {
      autoAdvanceTimerRef.current = setTimeout(() => {
        if (currentQuestionIndex < quizQuestions.length - 1) {
          setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
        } else {
          setShowResults(true);
        }
      }, 200);
    }
  };

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, [currentQuestionIndex]);

  const handlePreviousQuestion = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setCurrentQuestionIndex((prevIndex) => prevIndex - 1);
  };

  const handleNextQuestion = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetakeQuiz = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
  };

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  const sheetSx = {
    maxWidth: 720,
    mx: 'auto',
    p: { xs: 2.5, sm: 4.5 },
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    borderRadius: 2.5,
  } as const;

  if (showResults) {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (q.correctAnswers.includes(userAnswers[q.id])) {
        score++;
      }
    });

    return (
      <Container
        component="main"
        maxWidth="md"
        sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Box sx={sheetSx}>
          <Typography variant="h2" component="h1">
            Your daily habit summary
          </Typography>
          <Typography
            sx={{
              mt: 1.5,
              fontSize: '1rem',
              lineHeight: 1.65,
              color: 'text.secondary',
              maxWidth: '60ch',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            Your habits match our general guidance on {score} of {quizQuestions.length} questions.
            This check-in is for everyday awareness and stays in your browser.
          </Typography>

          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3.5 }}>
            {quizQuestions.map((q) => {
              const userAnswer = userAnswers[q.id];
              const isAligned = userAnswer !== undefined && q.correctAnswers.includes(userAnswer);
              const tone = isAligned ? 'success.main' : 'secondary.main';
              return (
                <Box
                  component="li"
                  key={q.id}
                  sx={{
                    py: 2.25,
                    pl: 2.25,
                    borderTop: 1,
                    borderColor: 'divider',
                    position: 'relative',
                  }}
                >
                  <Box
                    aria-hidden
                    sx={{
                      position: 'absolute',
                      left: 0,
                      top: 18,
                      bottom: 18,
                      width: 3,
                      borderRadius: 1,
                      bgcolor: tone,
                    }}
                  />
                  <Typography sx={{ fontSize: '1rem', fontWeight: 650, lineHeight: 1.45 }}>
                    {q.question}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary' }}>
                    Your answer:{' '}
                    <Box component="span" sx={{ fontWeight: 650, color: tone }}>
                      {userAnswer || 'Not answered'}
                    </Box>
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.25, color: 'text.secondary' }}>
                    Recommended habit:{' '}
                    <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {q.correctAnswers.join(' or ')}
                    </Box>
                  </Typography>
                </Box>
              );
            })}
          </Box>

          <Box
            component="section"
            aria-labelledby="keep-learning"
            sx={{ mt: 4, pt: 3.5, borderTop: 1, borderColor: 'divider' }}
          >
            <Typography id="keep-learning" variant="h5" component="h2">
              Keep learning
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, mt: 1.5, mb: 0 }}>
              {QUIZ_GUIDES.map(({ label, to }) => (
                <Typography key={to} component="li" sx={{ mb: 0.75, fontSize: '1rem', lineHeight: 1.6 }}>
                  <Link component={RouterLink} to={to}>{label}</Link>
                </Typography>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 4, flexWrap: 'wrap' }}>
            <Button component={RouterLink} to="/find-a-clinic" variant="contained" size="large">
              Find a clinic
            </Button>
            <Button variant="outlined" size="large" onClick={handleRetakeQuiz}>
              Retake check-in
            </Button>
          </Box>
        </Box>
      </Container>
    );
  }

  if (!currentQuestion) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Typography sx={{ fontSize: '1rem' }}>Loading check-in…</Typography>
      </Container>
    );
  }

  return (
    <Container
      component="main"
      maxWidth="md"
      sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Box sx={sheetSx}>
        <Typography variant="h2" component="h1">
          Oral health check-in
        </Typography>
        <Typography
          sx={{
            mt: 1.5,
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'text.secondary',
            maxWidth: '60ch',
          }}
        >
          Review your everyday habits across brushing, flossing, diet, and routine check-ups. No
          account is needed, and your answers stay in your browser.
        </Typography>

        <Box sx={{ mt: 3.5, mb: 4 }}>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}
          >
            Question {currentQuestionIndex + 1} of {quizQuestions.length}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={progress}
            aria-label="Check-in progress"
            sx={{ mt: 1.25, height: 4, borderRadius: 2 }}
          />
        </Box>

        <FormControl component="fieldset" fullWidth>
          <FormLabel
            component="legend"
            sx={{
              fontSize: '1.125rem',
              fontWeight: 650,
              lineHeight: 1.45,
              color: 'text.primary',
              mb: 2.5,
              '&.Mui-focused': { color: 'text.primary' },
            }}
          >
            {currentQuestion.question}
          </FormLabel>
          <RadioGroup
            name={`question-${currentQuestion.id}`}
            value={userAnswers[currentQuestion.id] || ''}
            onChange={(e) => handleOptionSelect(currentQuestion.id, e.target.value)}
            sx={{ gap: 1.5 }}
          >
            {currentQuestion.options.map((option) => {
              const selected = userAnswers[currentQuestion.id] === option;
              return (
                <FormControlLabel
                  key={option}
                  value={option}
                  control={<Radio />}
                  label={option}
                  sx={{
                    m: 0,
                    px: 2,
                    py: 1,
                    border: 1,
                    borderRadius: 2,
                    borderColor: selected ? 'primary.main' : 'divider',
                    bgcolor: selected
                      ? alpha(theme.palette.primary.main, isDarkMode ? 0.16 : 0.07)
                      : 'transparent',
                    transition: OPTION_TRANSITION,
                    '&:hover': {
                      borderColor: 'primary.main',
                      bgcolor: selected
                        ? alpha(theme.palette.primary.main, isDarkMode ? 0.18 : 0.09)
                        : alpha(theme.palette.primary.main, isDarkMode ? 0.06 : 0.03),
                    },
                  }}
                />
              );
            })}
          </RadioGroup>
        </FormControl>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 4,
            pt: 3,
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Button
            variant="outlined"
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>
          {currentQuestionIndex < quizQuestions.length - 1 ? (
            <Button variant="contained" onClick={handleNextQuestion}>
              Next
            </Button>
          ) : (
            <Button variant="contained" onClick={() => setShowResults(true)}>
              See summary
            </Button>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default Quiz;
