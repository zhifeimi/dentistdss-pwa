import React, { MouseEvent } from 'react';
import { alpha, Box, Button, Link, Typography } from '@mui/material';
import {
  Directions as DirectionsIcon,
  Place as PlaceIcon,
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router';
import { openDirections } from '../../utils/mapUtils';
import type { Clinic } from '../../types/api';

interface ClinicCardProps {
  clinic: Clinic;
  isSelected: boolean;
  onClick: () => void;
  /** The clinic's public page (/dentists/...), when it has one. */
  pagePath?: string;
}

const stop = (event: MouseEvent) => event.stopPropagation();

const TRANSITION =
  'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * ClinicCard: one clinic search result. Clicking the card (or "Show on map")
 * highlights it on the map; the actions book a visit, view the clinic page,
 * or open directions.
 */
const ClinicCard = React.memo<ClinicCardProps>(({ clinic, isSelected, onClick, pagePath }) => {
  const address = [
    clinic.address,
    clinic.city,
    [clinic.state, clinic.zipCode].filter(Boolean).join(' '),
  ]
    .filter(Boolean)
    .join(', ');
  const hasLocation = Boolean(clinic.latitude && clinic.longitude);

  const handleDirections = (event: MouseEvent): void => {
    event.stopPropagation();
    if (clinic.latitude && clinic.longitude) {
      openDirections({ latitude: clinic.latitude, longitude: clinic.longitude, name: clinic.name });
    }
  };

  return (
    <Box
      component="li"
      onClick={onClick}
      sx={{
        listStyle: 'none',
        p: { xs: 2.25, sm: 2.5 },
        bgcolor: (theme) =>
          isSelected
            ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.035 : 0.1)
            : theme.palette.background.paper,
        border: 1,
        borderColor: isSelected ? 'primary.main' : 'divider',
        boxShadow: (theme) => (isSelected ? `inset 0 0 0 1px ${theme.palette.primary.main}` : 'none'),
        borderRadius: 2.5,
        cursor: 'pointer',
        transition: TRANSITION,
        '&:hover': {
          borderColor: isSelected ? 'primary.main' : 'text.secondary',
        },
      }}
    >
      <Typography
        component="h3"
        sx={{ fontSize: '1rem', fontWeight: 650, lineHeight: 1.4, color: 'text.primary' }}
      >
        {clinic.name}
      </Typography>

      {address && (
        <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
          {address}
        </Typography>
      )}

      {(clinic.phoneNumber || clinic.email || clinic.website) && (
        <Box sx={{ mt: 1.25, display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5 }}>
          {clinic.phoneNumber && (
            <Link
              href={`tel:${clinic.phoneNumber}`}
              variant="body2"
              onClick={stop}
              sx={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {clinic.phoneNumber}
            </Link>
          )}
          {clinic.email && (
            <Link href={`mailto:${clinic.email}`} variant="body2" onClick={stop}>
              Email
            </Link>
          )}
          {clinic.website && (
            <Link
              href={clinic.website}
              target="_blank"
              rel="noopener noreferrer"
              variant="body2"
              onClick={stop}
            >
              Website
            </Link>
          )}
        </Box>
      )}

      <Box
        sx={{
          mt: 2,
          pt: 1.75,
          borderTop: 1,
          borderColor: 'divider',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Button
          component={RouterLink}
          to={`/appointments?book=${encodeURIComponent(String(clinic.id))}`}
          variant="contained"
          size="small"
          onClick={stop}
        >
          Book a visit
        </Button>
        {pagePath && (
          <Button component={RouterLink} to={pagePath} size="small" variant="outlined" onClick={stop}>
            Clinic page
          </Button>
        )}
        <Button
          size="small"
          variant={isSelected ? 'outlined' : 'text'}
          startIcon={<PlaceIcon />}
          onClick={(event) => {
            event.stopPropagation();
            onClick();
          }}
          aria-pressed={isSelected}
        >
          Show on map
        </Button>
        {hasLocation && (
          <Button size="small" variant="text" startIcon={<DirectionsIcon />} onClick={handleDirections}>
            Directions
          </Button>
        )}
      </Box>
    </Box>
  );
});

ClinicCard.displayName = 'ClinicCard';

export default ClinicCard;
