import React from 'react';
import { Box, Button, Container, Typography, useTheme } from '@mui/material';
import { OPEN_DENTABOT_EVENT } from '../../../../components/Home/Helper';
import ChatPreviewCard from './ChatPreviewCard';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * DentabotSection: asymmetric 5fr / 7fr editorial spread pairing art-directed
 * imagery with plain-English clinical guidance copy and ChatPreviewCard.
 */
const DentabotSection: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const subtleBg = `var(--dss-surface-subtle, ${isDark ? '#11211E' : '#EFF4F2'})`;

  return (
    <Box
      component="section"
      aria-labelledby="dentabot-heading"
      sx={{ py: { xs: 8, md: 12 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            gap: { xs: 5, md: 8 },
            alignItems: 'start',
          }}
        >
          {/* Left editorial frame (5fr) */}
          <Box
            sx={{
              width: '100%',
              aspectRatio: '4 / 5',
              bgcolor: subtleBg,
              borderRadius: 3,
              overflow: 'hidden',
              border: 1,
              borderColor: 'divider',
            }}
          >
            <Box
              component="img"
              src="/images/redesign/dentabot-care.png"
              alt="Calm morning still life on pale honed stone with a glass of fresh water and eucalyptus"
              loading="lazy"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Box>

          {/* Right clinical guidance + conversation preview (7fr) */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              id="dentabot-heading"
              variant="h2"
              sx={{ maxWidth: '18ch', color: 'text.primary' }}
            >
              Calm answers before you book
            </Typography>

            <Typography
              sx={{
                mt: 2.5,
                fontSize: '1rem',
                lineHeight: 1.65,
                color: 'text.secondary',
                maxWidth: '60ch',
              }}
            >
              Describe what you are feeling in your own words. Dentabot explains common causes,
              outlines safe self-care while you wait, and helps you judge when to see a dentist.
            </Typography>

            <Typography
              sx={{
                mt: 2.5,
                pl: 2,
                borderLeft: 2,
                borderColor: 'secondary.main',
                fontSize: '1rem',
                lineHeight: 1.65,
                color: 'text.primary',
                maxWidth: '60ch',
              }}
            >
              Dentabot provides general dental information, not a clinical diagnosis. For severe
              pain, facial swelling, or bleeding that will not stop, contact a clinic or call 000
              immediately.
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{
                mt: 3.5,
                transition: `background-color 180ms ${EASE}`,
              }}
              onClick={() => window.dispatchEvent(new Event(OPEN_DENTABOT_EVENT))}
            >
              Ask Dentabot
            </Button>

            <Box sx={{ mt: 4.5 }}>
              <ChatPreviewCard />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DentabotSection;
