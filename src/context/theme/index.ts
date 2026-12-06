import { alpha, createTheme, Shadows, Theme } from '@mui/material/styles';
import { ThemeMode } from '../../types';

// DentistDSS theme: "Daylight Clinical Sanctuary".
// Deep eucalyptus pine anchors primary actions, warm mineral brass carries
// gentle secondary emphasis, and sunlit porcelain surfaces with crisp hairline
// borders keep both patient journeys and clinic schedules calm. Two font
// families only: Plus Jakarta Sans for editorial h1/h2 display headings and
// Atkinson Hyperlegible Next for all body prose, UI controls, and dashboard
// tables.
const TOKENS = {
  light: {
    background: '#FAFCFB',
    surfaceSubtle: '#EFF4F2',
    paper: '#FFFFFF',
    primary: '#0D5C50',
    primaryLight: '#287A6D',
    primaryDark: '#08473D',
    primaryContrast: '#FFFFFF',
    accent: '#A85D22',
    accentLight: '#C97B3E',
    accentDark: '#824415',
    accentContrast: '#FFFFFF',
    text: '#0B2420',
    textSecondary: '#4A615C',
    divider: '#DCE5E2',
    border: '#C2D1CC',
    executiveBg: '#082D28',
  },
  dark: {
    background: '#0A1614',
    surfaceSubtle: '#11211E',
    paper: '#132622',
    primary: '#6ED0BA',
    primaryLight: '#96DFCE',
    primaryDark: '#4EB49E',
    primaryContrast: '#06211C',
    accent: '#E8A66A',
    accentLight: '#F2BF8F',
    accentDark: '#CF8A4C',
    accentContrast: '#261304',
    text: '#ECF4F1',
    textSecondary: '#9AB2AC',
    divider: '#213631',
    border: '#324C46',
    executiveBg: '#0C2521',
  },
} as const;

const DISPLAY_FONT_FAMILY =
  '"Plus Jakarta Sans", "Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", system-ui, -apple-system, "Segoe UI", sans-serif';

const FONT_FAMILY =
  '"Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const MOTION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Shadows only for floating layers (menus, dialogs, FABs); resting surfaces
// use hairline borders instead.
const makeShadows = (mode: ThemeMode): Shadows => {
  const ink = mode === 'light' ? '11, 36, 32' : '0, 0, 0';
  const strength = mode === 'light' ? 1 : 2.5;
  return [
    'none',
    ...Array.from({ length: 24 }, (_, i) => {
      const n = i + 1;
      return `0 1px 2px rgba(${ink}, ${(0.04 * strength).toFixed(2)}), 0 ${n}px ${n * 2.5}px rgba(${ink}, ${(0.07 * strength).toFixed(2)})`;
    }),
  ] as Shadows;
};

const theme = (mode: ThemeMode): Theme => {
  const t = TOKENS[mode];
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: t.primary,
        light: t.primaryLight,
        dark: t.primaryDark,
        contrastText: t.primaryContrast,
      },
      secondary: {
        main: t.accent,
        light: t.accentLight,
        dark: t.accentDark,
        contrastText: t.accentContrast,
      },
      success: isLight
        ? { main: '#2F6B1F', light: '#4E8F3A', dark: '#21501A', contrastText: '#FFFFFF' }
        : { main: '#8FD47A', light: '#B2E3A2', dark: '#6DBA57', contrastText: '#0D2407' },
      warning: isLight
        ? { main: '#9A5B00', light: '#C27A12', dark: '#734400', contrastText: '#FFFFFF' }
        : { main: '#F2B95C', light: '#F6CD8A', dark: '#D99A35', contrastText: '#2B1A00' },
      error: isLight
        ? { main: '#B42318', light: '#D3473C', dark: '#8A1A12', contrastText: '#FFFFFF' }
        : { main: '#F59187', light: '#F8B1A9', dark: '#E5695C', contrastText: '#2B0905' },
      info: isLight
        ? { main: '#1F5AA6', light: '#3E78C4', dark: '#16427B', contrastText: '#FFFFFF' }
        : { main: '#8DB8F2', light: '#B0CEF6', dark: '#6A9BE0', contrastText: '#06182E' },
      background: {
        default: t.background,
        paper: t.paper,
      },
      text: {
        primary: t.text,
        secondary: t.textSecondary,
      },
      divider: t.divider,
      action: {
        hover: alpha(t.text, isLight ? 0.04 : 0.06),
        selected: alpha(t.primary, isLight ? 0.08 : 0.14),
        focus: alpha(t.primary, 0.14),
      },
    },
    shape: {
      borderRadius: 10,
    },
    shadows: makeShadows(mode),
    typography: {
      fontFamily: FONT_FAMILY,
      fontWeightRegular: 400,
      fontWeightMedium: 550,
      fontWeightBold: 700,
      // Editorial display headings use Plus Jakarta Sans; body prose, UI labels,
      // and dashboard views remain in Atkinson Hyperlegible Next.
      h1: {
        fontFamily: DISPLAY_FONT_FAMILY,
        fontSize: 'clamp(2.75rem, 1.75rem + 3.4vw, 4.5rem)',
        fontWeight: 700,
        lineHeight: 1.04,
        letterSpacing: '-0.032em',
      },
      h2: {
        fontFamily: DISPLAY_FONT_FAMILY,
        fontSize: 'clamp(1.75rem, 1.3rem + 1.5vw, 2.35rem)',
        fontWeight: 650,
        lineHeight: 1.12,
        letterSpacing: '-0.024em',
      },
      h3: {
        fontFamily: FONT_FAMILY,
        fontSize: 'clamp(1.5rem, 1.3rem + 0.9vw, 1.953rem)',
        fontWeight: 680,
        lineHeight: 1.2,
        letterSpacing: '-0.016em',
      },
      h4: {
        fontFamily: FONT_FAMILY,
        fontSize: '1.5625rem',
        fontWeight: 680,
        lineHeight: 1.24,
        letterSpacing: '-0.012em',
      },
      h5: {
        fontFamily: FONT_FAMILY,
        fontSize: '1.25rem',
        fontWeight: 650,
        lineHeight: 1.3,
        letterSpacing: '-0.006em',
      },
      h6: {
        fontFamily: FONT_FAMILY,
        fontSize: '1.0625rem',
        fontWeight: 650,
        lineHeight: 1.35,
      },
      subtitle1: {
        fontFamily: FONT_FAMILY,
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.45,
      },
      subtitle2: {
        fontFamily: FONT_FAMILY,
        fontSize: '0.875rem',
        fontWeight: 600,
        lineHeight: 1.45,
      },
      body1: {
        fontFamily: FONT_FAMILY,
        fontSize: '1rem',
        lineHeight: 1.6,
      },
      body2: {
        fontFamily: FONT_FAMILY,
        fontSize: '0.875rem',
        lineHeight: 1.55,
      },
      caption: {
        fontFamily: FONT_FAMILY,
        fontSize: '0.8125rem',
        lineHeight: 1.45,
      },
      // Sentence case: group labels read as calm words rather than micro-caps.
      overline: {
        fontFamily: FONT_FAMILY,
        fontSize: '0.8125rem',
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
        textTransform: 'none',
      },
      button: {
        fontFamily: FONT_FAMILY,
        fontSize: '0.9375rem',
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
        textTransform: 'none',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // Shared tokens for custom CSS, editorial bands, and the schedule
          // calendar so every layer follows light and dark themes cleanly.
          ':root': {
            '--dss-font-display': DISPLAY_FONT_FAMILY,
            '--dss-font-sans': FONT_FAMILY,
            '--dss-paper': t.paper,
            '--dss-background': t.background,
            '--dss-surface-subtle': t.surfaceSubtle,
            '--dss-text': t.text,
            '--dss-text-secondary': t.textSecondary,
            '--dss-divider': t.divider,
            '--dss-border': t.border,
            '--dss-primary': t.primary,
            '--dss-primary-contrast': t.primaryContrast,
            '--dss-primary-tint': alpha(t.primary, isLight ? 0.08 : 0.16),
            '--dss-accent': t.accent,
            '--dss-executive-bg': t.executiveBg,
            '--dss-executive-ink': '#F1F7F5',
            '--dss-executive-muted': '#AECAC2',
            '--dss-executive-rule': 'rgba(241, 247, 245, 0.16)',
          },
          body: {
            backgroundColor: t.background,
          },
          '::selection': {
            backgroundColor: alpha(t.primary, 0.22),
          },
          ':focus-visible': {
            outlineColor: t.primary,
          },
          // Date pickers render their own outlined input; match the 48px
          // height of every other text field.
          '.MuiPickersOutlinedInput-root:not(.MuiPickersInputBase-inputSizeSmall) .MuiPickersInputBase-sectionsContainer':
            {
              paddingTop: 12.5,
              paddingBottom: 12.5,
            },
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.01ms !important',
              scrollBehavior: 'auto !important',
            },
          },
        },
      },
      MuiAppBar: {
        defaultProps: {
          elevation: 0,
          color: 'inherit',
        },
        styleOverrides: {
          root: {
            backgroundColor: t.paper,
            color: t.text,
            backgroundImage: 'none',
            boxShadow: 'none',
            borderBottom: `1px solid ${t.divider}`,
          },
        },
      },
      MuiButtonBase: {
        defaultProps: {
          disableRipple: false,
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            minHeight: 40,
            padding: '8px 18px',
            whiteSpace: 'nowrap',
            transition: `background-color 180ms ${MOTION_EASE}, border-color 180ms ${MOTION_EASE}, color 180ms ${MOTION_EASE}, transform 180ms ${MOTION_EASE}`,
            '@media (max-width: 600px)': {
              minHeight: 44,
            },
          },
          sizeSmall: {
            minHeight: 34,
            padding: '5px 12px',
            fontSize: '0.875rem',
            '@media (max-width: 600px)': {
              minHeight: 36,
            },
          },
          sizeLarge: {
            minHeight: 48,
            padding: '12px 24px',
            fontSize: '1rem',
          },
          outlined: {
            borderColor: t.border,
            '&:hover': {
              borderColor: isLight ? '#9CB0AA' : '#4C6861',
            },
            '&.MuiButton-colorPrimary': {
              borderColor: alpha(t.primary, 0.45),
              '&:hover': {
                borderColor: t.primary,
                backgroundColor: alpha(t.primary, 0.05),
              },
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            transition: `background-color 180ms ${MOTION_EASE}, color 180ms ${MOTION_EASE}, border-color 180ms ${MOTION_EASE}`,
          },
        },
      },
      MuiFab: {
        styleOverrides: {
          root: {
            boxShadow: isLight
              ? '0 2px 6px rgba(11, 36, 32, 0.10), 0 10px 24px rgba(11, 36, 32, 0.16)'
              : '0 2px 6px rgba(0, 0, 0, 0.35), 0 10px 24px rgba(0, 0, 0, 0.45)',
            transition: `background-color 180ms ${MOTION_EASE}, transform 180ms ${MOTION_EASE}, box-shadow 180ms ${MOTION_EASE}`,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: 12,
          },
          // Low elevations are resting porcelain surfaces: a crisp hairline
          // instead of drop shadows. Menus (8) and dialogs (24) keep lift.
          ...Object.fromEntries(
            [1, 2, 3, 4].map((n) => [
              `elevation${n}`,
              { border: `1px solid ${t.divider}`, boxShadow: 'none' },
            ]),
          ),
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: t.paper,
            border: `1px solid ${t.divider}`,
            boxShadow: 'none',
            transition: `border-color 180ms ${MOTION_EASE}, background-color 180ms ${MOTION_EASE}`,
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: 20,
            '&:last-child': { paddingBottom: 20 },
          },
        },
      },
      MuiCardHeader: {
        styleOverrides: {
          root: { padding: '16px 20px' },
          title: { fontSize: '1.0625rem', fontWeight: 650 },
        },
      },
      MuiAccordion: {
        defaultProps: { elevation: 0, disableGutters: true },
        styleOverrides: {
          root: {
            border: `1px solid ${t.divider}`,
            borderRadius: 12,
            '&::before': { display: 'none' },
            '&:not(:last-of-type)': { marginBottom: 8 },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 16,
            border: `1px solid ${t.divider}`,
          },
          paperFullScreen: {
            borderRadius: 0,
            border: 'none',
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontSize: '1.25rem', fontWeight: 650, padding: '20px 24px 12px' },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: { padding: '12px 24px 20px', gap: 8 },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            border: `1px solid ${t.divider}`,
            borderRadius: 12,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `1px solid ${t.divider}`,
            borderRadius: 12,
          },
          list: { padding: 6 },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            minHeight: 40,
            transition: `background-color 160ms ${MOTION_EASE}, color 160ms ${MOTION_EASE}`,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isLight ? t.text : '#ECF4F1',
            color: isLight ? '#FFFFFF' : '#0A1614',
            fontSize: '0.8125rem',
            fontWeight: 500,
            borderRadius: 8,
            padding: '6px 10px',
          },
          arrow: {
            color: isLight ? t.text : '#ECF4F1',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            borderRight: `1px solid ${t.divider}`,
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: t.divider },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 600,
          },
          sizeSmall: {
            fontSize: '0.8125rem',
            height: 26,
          },
          outlined: {
            borderColor: t.border,
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          colorDefault: {
            backgroundColor: alpha(t.primary, isLight ? 0.1 : 0.2),
            color: t.primary,
            fontWeight: 650,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: t.paper,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: t.border,
              transition: `border-color 180ms ${MOTION_EASE}`,
            },
            '&:hover:not(.Mui-disabled):not(.Mui-focused) .MuiOutlinedInput-notchedOutline': {
              borderColor: isLight ? '#96ABA4' : '#4E6A63',
            },
            // 48px fields: comfortable touch targets without 56px bulk.
            '& .MuiOutlinedInput-input:not(.MuiInputBase-inputMultiline):not(.MuiInputBase-inputSizeSmall):not(.MuiAutocomplete-input)':
              {
                paddingTop: 12.5,
                paddingBottom: 12.5,
              },
            '&.MuiInputBase-multiline:not(.MuiInputBase-sizeSmall)': {
              paddingTop: 12.5,
              paddingBottom: 12.5,
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            '&.MuiInputLabel-outlined:not(.MuiInputLabel-shrink):not(.MuiInputLabel-sizeSmall)': {
              transform: 'translate(14px, 12px) scale(1)',
            },
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: { marginLeft: 2, marginTop: 6 },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            transition: `background-color 160ms ${MOTION_EASE}, color 160ms ${MOTION_EASE}`,
            '&.Mui-selected': {
              backgroundColor: alpha(t.primary, isLight ? 0.08 : 0.14),
              color: t.primary,
              '& .MuiListItemIcon-root': { color: t.primary },
              '&:hover': {
                backgroundColor: alpha(t.primary, isLight ? 0.12 : 0.2),
              },
            },
          },
        },
      },
      MuiListItemIcon: {
        styleOverrides: {
          root: { minWidth: 36 },
        },
      },
      MuiTabs: {
        styleOverrides: {
          root: { minHeight: 44 },
          indicator: { height: 2, borderRadius: 2 },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: 44,
            fontWeight: 600,
            fontSize: '0.9375rem',
            textTransform: 'none',
            color: t.textSecondary,
            transition: `color 180ms ${MOTION_EASE}`,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottomColor: t.divider,
            fontVariantNumeric: 'tabular-nums',
          },
          head: {
            fontSize: '0.8125rem',
            fontWeight: 650,
            color: t.textSecondary,
            backgroundColor: t.surfaceSubtle,
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            '&.MuiTableRow-hover:hover': {
              backgroundColor: alpha(t.primary, isLight ? 0.035 : 0.06),
            },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            alignItems: 'flex-start',
          },
          standard: {
            border: '1px solid',
            '&.MuiAlert-colorSuccess': { borderColor: alpha(isLight ? '#2F6B1F' : '#8FD47A', 0.3) },
            '&.MuiAlert-colorInfo': { borderColor: alpha(isLight ? '#1F5AA6' : '#8DB8F2', 0.3) },
            '&.MuiAlert-colorWarning': { borderColor: alpha(isLight ? '#9A5B00' : '#F2B95C', 0.3) },
            '&.MuiAlert-colorError': { borderColor: alpha(isLight ? '#B42318' : '#F59187', 0.3) },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            backgroundColor: alpha(t.primary, 0.12),
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(t.text, isLight ? 0.07 : 0.1),
          },
        },
      },
      MuiStepIcon: {
        styleOverrides: {
          root: {
            color: t.border,
            '&.Mui-active, &.Mui-completed': { color: t.primary },
          },
          text: { fontWeight: 700 },
        },
      },
      MuiStepLabel: {
        styleOverrides: {
          label: {
            fontWeight: 500,
            '&.Mui-active, &.Mui-completed': { fontWeight: 650 },
          },
        },
      },
      MuiLink: {
        defaultProps: {
          underline: 'hover',
        },
        styleOverrides: {
          root: {
            fontWeight: 600,
            transition: `color 180ms ${MOTION_EASE}`,
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderColor: t.border,
            transition: `background-color 180ms ${MOTION_EASE}, border-color 180ms ${MOTION_EASE}, color 180ms ${MOTION_EASE}`,
            '&.Mui-selected': {
              color: t.primary,
              backgroundColor: alpha(t.primary, isLight ? 0.08 : 0.16),
            },
          },
        },
      },
      MuiBadge: {
        styleOverrides: {
          badge: { fontWeight: 700 },
        },
      },
    },
    transitions: {
      duration: {
        shortest: 120,
        shorter: 160,
        short: 180,
        standard: 200,
        complex: 280,
        enteringScreen: 200,
        leavingScreen: 160,
      },
      easing: {
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        easeOut: MOTION_EASE,
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
      },
    },
  });
};

export default theme;
