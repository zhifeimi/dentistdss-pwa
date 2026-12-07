import React, { useState } from 'react';
import {
  alpha,
  Box,
  Button,
  Container,
  InputAdornment,
  InputBase,
  Link,
  Typography,
  useTheme,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import { OPEN_DENTABOT_EVENT } from '../../../../components/Home/Helper';
import CarePreviewStage from './CarePreviewStage';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * HeroSection: centered monumental daylight hero bleeding to y = 0 behind the
 * borderless header, anchored by clinic search and the wide CarePreviewStage.
 */
const HeroSection: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/find-a-clinic?q=${encodeURIComponent(q)}` : '/find-a-clinic');
  };

  return (
    <Box
      component="section"
      aria-labelledby="welcome-hero-heading"
      sx={{
        pt: { xs: 12, md: 16 },
        pb: { xs: 8, md: 12 },
        backgroundImage: isDark
          ? 'radial-gradient(110% 58% at 50% 0%, rgba(110, 208, 186, 0.11) 0%, rgba(17, 33, 30, 0.45) 48%, transparent 100%)'
          : 'radial-gradient(110% 58% at 50% 0%, rgba(13, 92, 80, 0.08) 0%, rgba(239, 244, 242, 0.55) 46%, transparent 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            maxWidth: 760,
            mx: 'auto',
            textAlign: 'center',
          }}
        >
          <Typography
            id="welcome-hero-heading"
            variant="h1"
            sx={{
              maxWidth: '15ch',
              mx: 'auto',
              textWrap: 'balance',
              color: 'text.primary',
            }}
          >
            Find the dental care close to you, and book with clarity.
          </Typography>

          <Typography
            sx={{
              mt: 2.5,
              mx: 'auto',
              maxWidth: '52ch',
              fontSize: '1rem',
              lineHeight: 1.65,
              color: 'text.secondary',
            }}
          >
            Compare Australian dental clinics, see open appointments in real time, and book online
            without waiting on hold.
          </Typography>

          <Box
            component="form"
            role="search"
            onSubmit={handleSubmit}
            sx={{
              mt: { xs: 3.5, md: 4.5 },
              mx: 'auto',
              maxWidth: 640,
              p: 0.75,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'stretch',
              gap: 0.75,
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              borderRadius: 2.5,
              boxShadow: isDark
                ? '0 10px 30px rgba(0, 0, 0, 0.36)'
                : '0 10px 30px rgba(8, 45, 40, 0.07)',
              transition: `border-color 180ms ${EASE}, box-shadow 180ms ${EASE}`,
              '&:focus-within': {
                borderColor: 'primary.main',
                boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, isDark ? 0.24 : 0.14)}`,
              },
            }}
          >
            <InputBase
              fullWidth
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Suburb, clinic, or treatment"
              inputProps={{ 'aria-label': 'Search clinics', enterKeyHint: 'search' }}
              startAdornment={
                <InputAdornment position="start" sx={{ mr: 1.25 }}>
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: 22 }} aria-hidden />
                </InputAdornment>
              }
              sx={{
                flex: 1,
                px: 1.5,
                py: { xs: 1.125, sm: 0.75 },
                fontSize: '1rem',
                color: 'text.primary',
                '& input::placeholder': {
                  color: 'text.secondary',
                  opacity: 1,
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                flexShrink: 0,
                px: 3,
                borderRadius: 1.75,
                transition: `background-color 180ms ${EASE}`,
              }}
            >
              Find a clinic
            </Button>
          </Box>

          <Typography
            sx={{
              mt: 2.25,
              fontSize: '0.875rem',
              color: 'text.secondary',
              lineHeight: 1.6,
            }}
          >
            Unsure whether a symptom needs a visit?{' '}
            <Link
              component="button"
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_DENTABOT_EVENT))}
              sx={{
                verticalAlign: 'baseline',
                fontSize: 'inherit',
                fontWeight: 600,
                color: 'primary.main',
              }}
            >
              Ask Dentabot
            </Link>{' '}
            for plain-English guidance any time.
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6.5 } }}>
          <CarePreviewStage />
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
