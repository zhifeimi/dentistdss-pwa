import React from 'react';
import { Box, Button, Skeleton, Typography } from '@mui/material';
import ClinicCard from './ClinicCard';
import { useClinicPagePaths } from '../../directory/useClinicPagePaths';
import type { ClinicSearchResult } from '../../types/api';

interface ClinicListProps {
  clinics: ClinicSearchResult[];
  selectedClinic?: ClinicSearchResult | null;
  loading: boolean;
  /** The search request failed: say so instead of "no matches" */
  failed?: boolean;
  onRetry?: () => void;
  hasQuery: boolean;
  isMobile: boolean;
  onClinicSelect: (clinic: ClinicSearchResult) => void;
}

const Message: React.FC<{ title: string; text: string; action?: React.ReactNode }> = ({
  title,
  text,
  action,
}) => (
  <Box
    sx={{
      p: { xs: 2.5, sm: 3.5 },
      border: 1,
      borderColor: 'divider',
      borderRadius: 2.5,
      bgcolor: (theme) =>
        `var(--dss-surface-subtle, ${theme.palette.mode === 'light' ? '#EFF4F2' : '#11211E'})`,
    }}
  >
    <Typography sx={{ fontSize: '1rem', fontWeight: 650, color: 'text.primary' }}>
      {title}
    </Typography>
    <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary', maxWidth: '52ch' }}>
      {text}
    </Typography>
    {action && <Box sx={{ mt: 2 }}>{action}</Box>}
  </Box>
);

/** ClinicList: search results with loading, empty, error, and no-match states. */
const ClinicList = React.memo<ClinicListProps>(({
  clinics,
  selectedClinic,
  loading,
  failed = false,
  onRetry,
  hasQuery,
  onClinicSelect,
}) => {
  // Results that have a public page (/dentists/...) link to it.
  const pagePaths = useClinicPagePaths(clinics);

  return (
    <Box component="section" aria-labelledby="clinic-results-heading" aria-busy={loading}>
      <Typography
        id="clinic-results-heading"
        component="h2"
        sx={{
          mb: 1.75,
          fontSize: '1rem',
          fontWeight: 650,
          color: 'text.primary',
          fontVariantNumeric: 'tabular-nums',
        }}
        aria-live="polite"
      >
        {loading
          ? 'Searching clinics…'
          : failed
          ? 'Clinics'
          : hasQuery
          ? `${clinics.length} ${clinics.length === 1 ? 'clinic' : 'clinics'}`
          : 'Clinics'}
      </Typography>

      {loading ? (
        <Box sx={{ display: 'grid', gap: 1.75 }}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={156} sx={{ borderRadius: 2.5 }} />
          ))}
        </Box>
      ) : failed ? (
        <Message
          title="Couldn't search clinics"
          text="Something went wrong on our side or with your connection. Your search is still here, so you can try again."
          action={onRetry && (
            <Button variant="outlined" size="small" onClick={onRetry}>
              Retry
            </Button>
          )}
        />
      ) : !hasQuery ? (
        <Message
          title="Start with a suburb or clinic name"
          text="Enter a suburb, practice name, or treatment above and matching clinics will appear here."
        />
      ) : clinics.length === 0 ? (
        <Message
          title="No clinics match that search"
          text="Check the spelling, or try a nearby suburb or a broader treatment such as “check-up”."
        />
      ) : (
        <Box
          component="ul"
          aria-label="Clinic search results"
          sx={{ display: 'grid', gap: 1.75, p: 0, m: 0 }}
        >
          {clinics.map((clinic, index) => (
            <ClinicCard
              key={clinic.id || index}
              clinic={clinic}
              isSelected={selectedClinic?.id === clinic.id}
              onClick={() => onClinicSelect(clinic)}
              pagePath={clinic.slug ? pagePaths.get(clinic.slug) : undefined}
            />
          ))}
        </Box>
      )}
    </Box>
  );
});

ClinicList.displayName = 'ClinicList';

export default ClinicList;
