import React, { useState } from 'react';
import {
  alpha,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useTheme,
} from '@mui/material';

type VisitType = 'checkup' | 'sensitivity' | 'wisdom';

interface SlotItem {
  time: string;
  status: 'booked' | 'open';
}

interface VisitScenario {
  id: VisitType;
  label: string;
  appointmentName: string;
  duration: string;
  defaultTime: string;
  slots: SlotItem[];
  expectText: string;
  notesToBring: string[];
}

const SCENARIOS: Record<VisitType, VisitScenario> = {
  checkup: {
    id: 'checkup',
    label: 'Check-up & clean',
    appointmentName: 'Check-up & clean',
    duration: '40 min',
    defaultTime: '3:40 pm',
    slots: [
      { time: '9:00 am', status: 'booked' },
      { time: '10:20 am', status: 'open' },
      { time: '11:40 am', status: 'booked' },
      { time: '2:10 pm', status: 'open' },
      { time: '3:40 pm', status: 'open' },
    ],
    expectText:
      'A gentle visual exam of your teeth and gums, scale and polish to clear plaque build-up, and time to talk through any changes since your last visit.',
    notesToBring: [
      'Any bleeding when brushing or flossing',
      'Recent sensitivity to hot, cold, or sweet foods',
      'Updated medication list or private health fund card',
    ],
  },
  sensitivity: {
    id: 'sensitivity',
    label: 'Tooth sensitivity',
    appointmentName: 'Sensitivity assessment',
    duration: '30 min',
    defaultTime: '1:30 pm',
    slots: [
      { time: '9:30 am', status: 'booked' },
      { time: '11:00 am', status: 'open' },
      { time: '1:30 pm', status: 'open' },
      { time: '2:45 pm', status: 'booked' },
      { time: '4:15 pm', status: 'open' },
    ],
    expectText:
      'A focused check of the affected tooth and nearby gums, plus a quick temperature or bite test to tell enamel wear apart from decay or a small crack.',
    notesToBring: [
      'Which side and tooth feels tender when eating or drinking',
      'Whether the sting settles in a second or lingers afterwards',
      'How long you have noticed the sensation',
    ],
  },
  wisdom: {
    id: 'wisdom',
    label: 'Wisdom teeth',
    appointmentName: 'Wisdom tooth review',
    duration: '45 min',
    defaultTime: '10:45 am',
    slots: [
      { time: '8:45 am', status: 'booked' },
      { time: '10:45 am', status: 'open' },
      { time: '12:30 pm', status: 'booked' },
      { time: '2:30 pm', status: 'open' },
      { time: '4:00 pm', status: 'booked' },
    ],
    expectText:
      'An assessment of gum swelling and jaw space at the back of your mouth, with a discussion of imaging if your dentist needs to see how the roots sit.',
    notesToBring: [
      'Any jaw stiffness, pressure, or soreness near your back molars',
      'Whether discomfort comes and goes over several weeks',
      'Previous OPG X-rays if you have had them taken elsewhere',
    ],
  },
};

const SCENARIO_ORDER: VisitType[] = ['checkup', 'sensitivity', 'wisdom'];

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * CarePreviewStage: wide interactive stage pairing architectural clinic imagery
 * with a live-style patient booking and Dentabot preparation workbench.
 */
const CarePreviewStage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [visitType, setVisitType] = useState<VisitType>('checkup');
  const [selectedTimes, setSelectedTimes] = useState<Record<VisitType, string>>({
    checkup: SCENARIOS.checkup.defaultTime,
    sensitivity: SCENARIOS.sensitivity.defaultTime,
    wisdom: SCENARIOS.wisdom.defaultTime,
  });

  const scenario = SCENARIOS[visitType];
  const chosenTime = selectedTimes[visitType];
  const openCount = scenario.slots.filter((slot) => slot.status === 'open').length;
  const subtleBg = `var(--dss-surface-subtle, ${isDark ? '#11211E' : '#EFF4F2'})`;
  const hatch = alpha(theme.palette.text.primary, isDark ? 0.08 : 0.045);

  const handleVisitChange = (_event: React.MouseEvent<HTMLElement>, next: VisitType | null) => {
    if (next !== null) {
      setVisitType(next);
    }
  };

  return (
    <Box
      aria-label="Interactive appointment and Dentabot visit preparation preview"
      sx={{
        width: '100%',
        maxWidth: 1080,
        mx: 'auto',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: isDark
          ? '0 18px 48px rgba(0, 0, 0, 0.42)'
          : '0 16px 44px rgba(8, 45, 40, 0.07)',
      }}
    >
      {/* Editorial architectural daylight studio banner */}
      <Box
        sx={{
          width: '100%',
          height: { xs: 185, sm: 230, md: 256 },
          bgcolor: subtleBg,
          borderBottom: 1,
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src="/images/redesign/sanctuary-hero.png"
          alt="Sunlit Australian dental studio lounge with pale stone surfaces and eucalyptus"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 45%',
            display: 'block',
          }}
        />
      </Box>

      {/* Clinic header + connected scenario selector */}
      <Box
        sx={{
          px: { xs: 2.5, sm: 3.5 },
          py: 2.25,
          bgcolor: subtleBg,
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'text.primary',
              lineHeight: 1.35,
            }}
          >
            Harbourside Dental, North Sydney
          </Typography>
          <Typography
            sx={{
              fontSize: '0.875rem',
              color: 'text.secondary',
              lineHeight: 1.45,
            }}
          >
            Dr Mei Tanaka, general dentist · Thursday
          </Typography>
        </Box>

        <ToggleButtonGroup
          exclusive
          value={visitType}
          onChange={handleVisitChange}
          aria-label="Preview visit type"
          sx={{
            display: { xs: 'grid', sm: 'inline-flex' },
            gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))', sm: 'none' },
            width: { xs: '100%', sm: 'auto' },
            maxWidth: '100%',
            bgcolor: 'background.paper',
            borderRadius: 2,
            '& .MuiToggleButtonGroup-grouped': {
              borderColor: 'divider',
              px: { xs: 1, sm: 2 },
              py: { xs: 0.875, sm: 0.75 },
              fontSize: { xs: '0.8125rem', sm: '0.875rem' },
              fontWeight: 600,
              lineHeight: 1.3,
              whiteSpace: { xs: 'normal', sm: 'nowrap' },
              color: 'text.secondary',
              transition: `background-color 180ms ${EASE}, color 180ms ${EASE}, border-color 180ms ${EASE}`,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, isDark ? 0.1 : 0.05),
                color: 'text.primary',
              },
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                borderColor: 'primary.main',
                '&:hover': {
                  bgcolor: 'primary.dark',
                  color: 'primary.contrastText',
                },
              },
            },
          }}
        >
          {SCENARIO_ORDER.map((id) => (
            <ToggleButton key={id} value={id}>
              {SCENARIOS[id].label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {/* Two-pane hairline workbench: open slots + Dentabot visit preparation */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.08fr 0.92fr' },
        }}
      >
        {/* Left pane: interactive slot book */}
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            minWidth: 0,
            borderRight: { md: 1 },
            borderBottom: { xs: 1, md: 0 },
            borderColor: 'divider',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 1,
              mb: 2,
            }}
          >
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'text.primary' }}>
              Open appointment times
            </Typography>
            <Typography
              sx={{
                fontSize: '0.875rem',
                color: 'text.secondary',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {scenario.duration} · {openCount} times open
            </Typography>
          </Box>

          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              borderTop: 1,
              borderColor: 'divider',
            }}
          >
            {scenario.slots.map((slot) => {
              const isBooked = slot.status === 'booked';
              const isSelected = !isBooked && slot.time === chosenTime;

              return (
                <Box
                  component="li"
                  key={`${visitType}-${slot.time}`}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '84px minmax(0, 1fr)',
                    alignItems: 'stretch',
                    minHeight: 48,
                    borderBottom: 1,
                    borderColor: 'divider',
                  }}
                >
                  <Typography
                    sx={{
                      alignSelf: 'center',
                      pr: 1.5,
                      fontSize: '0.875rem',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? 'text.primary' : 'text.secondary',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {slot.time}
                  </Typography>

                  <Box
                    sx={{
                      borderLeft: 1,
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      px: 1.25,
                      py: 0.625,
                      ...(isBooked && {
                        backgroundImage: `repeating-linear-gradient(135deg, ${hatch} 0 6px, transparent 6px 12px)`,
                      }),
                    }}
                  >
                    {isBooked
                      ? (
                        <Typography
                          sx={{
                            fontSize: '0.875rem',
                            color: 'text.secondary',
                            px: 0.75,
                          }}
                        >
                          Booked
                        </Typography>
                      )
                      : (
                        <Box
                          component="button"
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setSelectedTimes((prev) => ({ ...prev, [visitType]: slot.time }))
                          }
                          sx={{
                            width: '100%',
                            border: 0,
                            cursor: 'pointer',
                            textAlign: 'left',
                            font: 'inherit',
                            borderRadius: 1.25,
                            px: 1.5,
                            py: 0.75,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 1.5,
                            bgcolor: isSelected ? 'primary.main' : 'transparent',
                            color: isSelected ? 'primary.contrastText' : 'primary.main',
                            transition: `background-color 180ms ${EASE}, color 180ms ${EASE}`,
                            '&:hover': {
                              bgcolor: isSelected
                                ? 'primary.dark'
                                : alpha(theme.palette.primary.main, isDark ? 0.14 : 0.08),
                            },
                            '&:focus-visible': {
                              outline: `2px solid ${theme.palette.primary.main}`,
                              outlineOffset: 2,
                            },
                          }}
                        >
                          <Typography
                            component="span"
                            sx={{
                              fontSize: '0.875rem',
                              fontWeight: isSelected ? 700 : 600,
                              color: 'inherit',
                            }}
                          >
                            {isSelected ? scenario.appointmentName : 'Open'}
                          </Typography>
                          <Typography
                            component="span"
                            sx={{
                              fontSize: '0.875rem',
                              fontWeight: isSelected ? 600 : 500,
                              color: isSelected ? 'inherit' : 'text.secondary',
                              fontVariantNumeric: 'tabular-nums',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {isSelected ? 'Selected' : scenario.duration}
                          </Typography>
                        </Box>
                      )}
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Typography
            sx={{
              mt: 2,
              fontSize: '0.875rem',
              color: 'text.secondary',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            Selected preview: {chosenTime} with Dr Mei Tanaka. Confirmed straight from the clinic
            schedule.
          </Typography>
        </Box>

        {/* Right pane: Dentabot visit preparation summary */}
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            minWidth: 0,
            bgcolor: subtleBg,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 2.5,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'text.primary', mb: 2 }}>
              Dentabot visit preparation
            </Typography>

            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 700,
                color: 'primary.main',
                mb: 0.75,
              }}
            >
              What to expect
            </Typography>
            <Typography
              sx={{
                fontSize: '1rem',
                color: 'text.primary',
                lineHeight: 1.6,
                maxWidth: '52ch',
              }}
            >
              {scenario.expectText}
            </Typography>

            <Typography
              sx={{
                mt: 2.5,
                fontSize: '0.875rem',
                fontWeight: 700,
                color: 'primary.main',
                mb: 1,
              }}
            >
              Helpful notes for your booking form
            </Typography>
            <Box
              component="ul"
              sx={{
                m: 0,
                pl: 2.25,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.75,
              }}
            >
              {scenario.notesToBring.map((item) => (
                <Typography
                  component="li"
                  key={item}
                  sx={{
                    fontSize: '1rem',
                    color: 'text.secondary',
                    lineHeight: 1.55,
                    maxWidth: '50ch',
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>

          <Typography
            sx={{
              pt: 2,
              borderTop: 1,
              borderColor: 'divider',
              fontSize: '0.875rem',
              color: 'text.secondary',
              lineHeight: 1.55,
            }}
          >
            Dentabot shares general preparation guidance, not a diagnosis. Your dentist confirms
            treatment after examining you.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default CarePreviewStage;
