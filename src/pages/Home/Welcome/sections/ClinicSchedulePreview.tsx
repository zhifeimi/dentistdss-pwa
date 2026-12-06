import React from 'react';
import { alpha, Box, Typography, useTheme } from '@mui/material';
import { BrandMark } from '../../../../components/shared/BrandMark';

type Kind = 'checkup' | 'treatment' | 'newPatient' | 'long';

interface ScheduleVisit {
  row: number;
  span: number;
  who: string;
  what: string;
  kind: Kind;
}

// Rows are 30-minute slots from 8:30; `row` is the first slot, `span` how many.
const COLUMNS: { dentist: string; role: string; visits: ScheduleVisit[] }[] = [
  {
    dentist: 'Dr Mei Tanaka',
    role: 'Chair 1',
    visits: [
      { row: 0, span: 2, who: 'Lena Hart', what: 'Crown fitting', kind: 'treatment' },
      { row: 2, span: 1, who: 'Sam Ortiz', what: 'Check-up', kind: 'checkup' },
      { row: 4, span: 2, who: 'Priya Nair', what: 'New patient exam', kind: 'newPatient' },
    ],
  },
  {
    dentist: 'Dr Samuel Okafor',
    role: 'Chair 2',
    visits: [
      { row: 0, span: 1, who: 'Theo Park', what: 'Check-up', kind: 'checkup' },
      { row: 1, span: 2, who: 'Ava Collins', what: 'Composite filling', kind: 'treatment' },
      { row: 4, span: 3, who: 'Noah Reid', what: 'Root canal review', kind: 'long' },
    ],
  },
  {
    dentist: 'Dr Hannah Patel',
    role: 'Chair 3',
    visits: [
      { row: 1, span: 2, who: 'Chloe Nguyen', what: 'New patient exam', kind: 'newPatient' },
      { row: 3, span: 1, who: 'Liam Fraser', what: 'Scale & clean', kind: 'checkup' },
      { row: 5, span: 2, who: 'Grace Ellis', what: 'Wisdom tooth check', kind: 'treatment' },
    ],
  },
];

const TIMES = ['8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];
const ROW = 44;

/**
 * ClinicSchedulePreview: code-built product view of a practice's morning
 * schedule across clinicians. Pure sans-serif precision; zero required props.
 */
const ClinicSchedulePreview: React.FC = () => {
  const theme = useTheme();
  const { palette } = theme;
  const isDark = palette.mode === 'dark';
  const subtleBg = `var(--dss-surface-subtle, ${isDark ? '#11211E' : '#EFF4F2'})`;

  const kindColor: Record<Kind, string> = {
    checkup: palette.primary.main,
    treatment: isDark ? '#54B8A3' : '#1E7062',
    newPatient: palette.secondary.main,
    long: isDark ? '#D89254' : '#8A4B1A',
  };

  return (
    <Box
      role="img"
      aria-label="Preview of a clinic's morning schedule in DentistDSS across three practitioners"
      sx={{
        width: '100%',
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderRadius: 3,
        border: 1,
        borderColor: 'divider',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '60px minmax(0, 1fr)' },
        boxShadow: isDark
          ? '0 22px 56px rgba(0, 0, 0, 0.45)'
          : '0 20px 52px rgba(4, 24, 21, 0.24)',
        fontFamily: theme.typography.fontFamily,
      }}
    >
      {/* Collapsed sidebar rail */}
      <Box
        aria-hidden
        sx={{
          display: { xs: 'none', sm: 'flex' },
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1.5,
          py: 2.25,
          bgcolor: subtleBg,
          borderRight: 1,
          borderColor: 'divider',
        }}
      >
        <BrandMark size={28} />
        {[true, false, false, false].map((active, index) => (
          <Box
            key={index}
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1.5,
              position: 'relative',
              bgcolor: active ? alpha(palette.primary.main, isDark ? 0.2 : 0.12) : 'transparent',
              border: active ? 0 : 1,
              borderColor: 'divider',
              ...(active && {
                boxShadow: `inset 3px 0 0 ${palette.primary.main}`,
              }),
            }}
          />
        ))}
      </Box>

      <Box aria-hidden sx={{ minWidth: 0 }}>
        {/* Header bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            px: { xs: 2, sm: 3 },
            py: 2,
            bgcolor: subtleBg,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'text.primary' }}>
              Thursday schedule
            </Typography>
            <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>
              Harbourside Dental
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap' }}>
            {[
              ['16', 'booked'],
              ['5', 'open'],
              ['3', 'new patients'],
            ].map(([count, label]) => (
              <Typography
                key={label}
                sx={{
                  fontSize: '0.875rem',
                  color: 'text.secondary',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>
                  {count}
                </Box>{' '}
                {label}
              </Typography>
            ))}
          </Box>
        </Box>

        {/* Calendar grid: 2 columns on compact mobile, 3 columns on md+ */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '52px repeat(2, minmax(0, 1fr))',
              md: '60px repeat(3, minmax(0, 1fr))',
            },
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }} />
          {COLUMNS.map(({ dentist, role }, index) => (
            <Box
              key={dentist}
              sx={{
                display: index === 2 ? { xs: 'none', md: 'flex' } : 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 1,
                px: 1.5,
                py: 1.25,
                borderLeft: 1,
                borderBottom: 1,
                borderColor: 'divider',
                minWidth: 0,
              }}
            >
              <Typography
                noWrap
                sx={{ fontSize: '0.875rem', fontWeight: 700, color: 'text.primary' }}
              >
                {dentist}
              </Typography>
              <Typography
                noWrap
                sx={{
                  fontSize: '0.8125rem',
                  color: 'text.secondary',
                  display: { xs: 'none', sm: 'inline' },
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {role}
              </Typography>
            </Box>
          ))}

          {/* Time axis */}
          <Box>
            {TIMES.map((time, idx) => (
              <Typography
                key={time}
                sx={{
                  display: 'block',
                  height: ROW,
                  pr: 1.25,
                  pt: 0.5,
                  textAlign: 'right',
                  fontSize: '0.8125rem',
                  color: 'text.secondary',
                  borderTop: idx === 0 ? 0 : 1,
                  borderColor: 'divider',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {time}
              </Typography>
            ))}
          </Box>

          {/* Practitioner columns */}
          {COLUMNS.map(({ dentist, visits }, index) => (
            <Box
              key={dentist}
              sx={{
                display: index === 2 ? { xs: 'none', md: 'block' } : 'block',
                position: 'relative',
                borderLeft: 1,
                borderColor: 'divider',
                backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${ROW - 1}px, ${palette.divider} ${ROW - 1}px ${ROW}px)`,
                height: ROW * TIMES.length,
                minWidth: 0,
              }}
            >
              {visits.map(({ row, span, who, what, kind }) => (
                <Box
                  key={who}
                  sx={{
                    position: 'absolute',
                    top: row * ROW + 3,
                    height: span * ROW - 6,
                    left: 6,
                    right: 6,
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 1,
                    borderLeft: 3,
                    borderColor: kindColor[kind],
                    bgcolor: alpha(kindColor[kind], isDark ? 0.2 : 0.1),
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: span === 1 ? 'center' : 'flex-start',
                  }}
                >
                  <Typography
                    noWrap
                    sx={{
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: 'text.primary',
                    }}
                  >
                    {who}
                  </Typography>
                  {span > 1 && (
                    <Typography
                      noWrap
                      sx={{
                        fontSize: '0.8125rem',
                        color: 'text.secondary',
                        lineHeight: 1.3,
                      }}
                    >
                      {what}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ClinicSchedulePreview;
