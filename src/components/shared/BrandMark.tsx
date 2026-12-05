import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';

// Molar on an eucalyptus-pine tile. Shared with public/favicon.svg; keep the
// path in sync if the mark changes.
export const MOLAR_PATH =
  'M9 11.6C9 8 11.4 6.6 13.6 7.3c1.6.5 3.2.5 4.8 0C20.6 6.6 23 8 23 11.6c0 2.6-.9 4.6-1.4 7l-.9 4.9c-.3 1.4-2.1 1.5-2.5.2l-1.3-4.3c-.3-.9-1.6-.9-1.9 0l-1.3 4.3c-.4 1.3-2.2 1.2-2.5-.2l-.9-4.9C9.9 16.2 9 14.2 9 11.6Z';

interface BrandMarkProps {
  size?: number;
  /** `inverse` puts a white tile on dark harbour-pine surfaces. */
  tone?: 'default' | 'inverse';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 32, tone = 'default' }) => {
  const theme = useTheme();
  const tile = tone === 'inverse' ? '#FFFFFF' : theme.palette.primary.main;
  const molar = tone === 'inverse' ? '#0D5C50' : theme.palette.primary.contrastText;
  return (
    <Box
      component="svg"
      viewBox="0 0 32 32"
      aria-hidden="true"
      sx={{ width: size, height: size, flexShrink: 0, display: 'block' }}
    >
      <rect width="32" height="32" rx="8" fill={tile} />
      <path d={MOLAR_PATH} fill={molar} />
    </Box>
  );
};

interface WordmarkProps {
  size?: number;
  /** `inverse` renders crisp light ink over dark harbour-pine panels. */
  tone?: 'default' | 'inverse';
}

/** Mark plus product name, scaled with stronger optical presence than nav links. */
export const Wordmark: React.FC<WordmarkProps> = ({ size = 32, tone = 'default' }) => (
  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
    <BrandMark size={size} tone={tone} />
    <Typography
      component="span"
      sx={{
        fontFamily: 'var(--dss-font-display)',
        fontWeight: 700,
        fontSize: Math.round(size * 0.625),
        letterSpacing: '-0.025em',
        lineHeight: 1,
        color: tone === 'inverse' ? 'var(--dss-executive-ink, #F1F7F5)' : 'text.primary',
        whiteSpace: 'nowrap',
      }}
    >
      DentistDSS
    </Typography>
  </Box>
);
