import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const STEPS: { title: string; text: string }[] = [
  {
    title: '1. Compare clinics near you',
    text:
      'Search by suburb, clinic name, or treatment to check opening hours, location, and available services side by side.',
  },
  {
    title: '2. Pick an open time online',
    text:
      'Choose the dentist and appointment slot that fits your week. Your clinic confirms the visit straight from its schedule.',
  },
  {
    title: '3. Arrive with your notes ready',
    text:
      'Share your reason for visiting and any symptoms once during booking so your dentist is prepared before you sit down.',
  },
];

/** HowItWorks: three-column architectural booking sequence on a clean hairline band. */
const HowItWorks: React.FC = () => (
  <Box
    component="section"
    aria-labelledby="how-booking-works"
    sx={{
      bgcolor: 'background.paper',
      borderTop: 1,
      borderBottom: 1,
      borderColor: 'divider',
      py: { xs: 8, md: 12 },
    }}
  >
    <Container maxWidth="lg">
      <Typography
        id="how-booking-works"
        variant="h2"
        sx={{ maxWidth: '24ch', color: 'text.primary' }}
      >
        Three quiet steps from search to chair
      </Typography>

      <Box
        component="ol"
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          mt: { xs: 5, md: 7 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: { xs: 4, md: 6 },
        }}
      >
        {STEPS.map(({ title, text }) => (
          <Box
            component="li"
            key={title}
            sx={{
              position: 'relative',
              borderTop: 1,
              borderColor: 'divider',
              pt: 3,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -1,
                left: 0,
                width: 40,
                height: 2,
                bgcolor: 'primary.main',
              },
            }}
          >
            <Typography
              component="h3"
              sx={{
                fontSize: '1rem',
                fontWeight: 700,
                color: 'text.primary',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1.4,
                mb: 1.25,
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                fontSize: '1rem',
                color: 'text.secondary',
                lineHeight: 1.65,
                maxWidth: '40ch',
              }}
            >
              {text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  </Box>
);

export default HowItWorks;
