import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';

const EXCHANGE: { from: 'user' | 'bot'; text: string }[] = [
  {
    from: 'user',
    text: 'My lower left molar hurts when I drink cold water. Should I book a visit?',
  },
  {
    from: 'bot',
    text:
      'Cold sensitivity often comes from enamel wear, a small cavity, or receding gums. If the ache lingers for more than a few seconds or wakes you at night, book an exam soon.',
  },
  {
    from: 'user',
    text: 'It only stings for a second and then settles.',
  },
  {
    from: 'bot',
    text:
      'That pattern is commonly mild. Try a sensitivity toothpaste for two weeks and brush gently. If it keeps returning, book a routine check-up nearby.',
  },
];

/**
 * ChatPreviewCard: static illustrative example of a Dentabot conversation,
 * exposed to assistive technology as a single labelled graphic.
 */
const ChatPreviewCard: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const subtleBg = `var(--dss-surface-subtle, ${isDark ? '#11211E' : '#EFF4F2'})`;

  return (
    <Box
      role="img"
      aria-label="Example conversation with Dentabot about a sensitive tooth"
      sx={{
        width: '100%',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2.5,
        overflow: 'hidden',
      }}
    >
      <Box
        aria-hidden
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          px: 2.5,
          py: 1.5,
          bgcolor: subtleBg,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: 'text.primary' }}>
          Dentabot
        </Typography>
        <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>
          Example guidance
        </Typography>
      </Box>

      <Box
        aria-hidden
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          p: { xs: 2, sm: 2.5 },
        }}
      >
        {EXCHANGE.map(({ from, text }) => (
          <Box
            key={text}
            sx={{
              alignSelf: from === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '88%',
              px: 1.75,
              py: 1.25,
              borderRadius: from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
              bgcolor: from === 'user' ? 'primary.main' : subtleBg,
              color: from === 'user' ? 'primary.contrastText' : 'text.primary',
              border: from === 'user' ? 0 : 1,
              borderColor: 'divider',
            }}
          >
            <Typography sx={{ fontSize: '0.875rem', lineHeight: 1.55 }}>{text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ChatPreviewCard;
