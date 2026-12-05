import React, { useCallback, useState } from 'react';
import { Box, Container, Link, Typography, useMediaQuery, useTheme } from '@mui/material';
import { Link as RouterLink, useSearchParams } from 'react-router';

import SearchSection from '../../../components/FindAClinic/SearchSection';
import MapSection from '../../../components/FindAClinic/MapSection';
import ClinicList from '../../../components/FindAClinic/ClinicList';

import { useClinicSearch } from '../../../hooks/useClinicSearch';
import { useMapControls } from '../../../hooks/useMapControls';
import type { ClinicSearchResult } from '../../../types/api';

interface ClinicWithCoords extends ClinicSearchResult {
  lat?: number;
  lng?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

/**
 * FindAClinic: clinic search opening directly into the search dock, results
 * list, and sticky map workspace. `?q=` pre-fills and runs the search.
 */
const FindAClinic: React.FC = React.memo(() => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams] = useSearchParams();

  const [clinicsWithCoords, setClinicsWithCoords] = useState<ClinicWithCoords[]>([]);

  const {
    searchKeywords,
    setSearchKeywords,
    clinics,
    loading,
    failed,
    handleSearch,
    clearResults,
  } = useClinicSearch(searchParams.get('q') ?? '');

  const {
    selectedClinic,
    mapCenter,
    mapZoom,
    infoWindowOpen,
    handleClinicSelect,
    handleMarkerClick,
    handleInfoWindowClose,
    onMapLoad,
    onMapUnmount,
  } = useMapControls();

  const selectedClinicAsSearchResult = selectedClinic as ClinicSearchResult | null;

  const handleClinicsWithCoordsChange = useCallback((geocodedClinics: ClinicWithCoords[]) => {
    setClinicsWithCoords(geocodedClinics);
  }, []);

  return (
    <Container
      component="main"
      maxWidth="lg"
      sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="h2" component="h1">
          Find a dental clinic
        </Typography>
        <Typography
          sx={{
            mt: 1.5,
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'text.secondary',
            maxWidth: '62ch',
          }}
        >
          Search by suburb, practice name, or treatment to compare locations on the map and request
          an appointment. Or{' '}
          <Link component={RouterLink} to="/dentists">
            browse clinics by state and suburb
          </Link>
          .
        </Typography>
      </Box>

      <SearchSection
        searchKeywords={searchKeywords}
        setSearchKeywords={setSearchKeywords}
        loading={loading}
        onSearch={handleSearch}
        onClearResults={clearResults}
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(360px, 5fr) 7fr' },
          gap: { xs: 3, md: 3.5 },
          alignItems: 'start',
        }}
      >
        <ClinicList
          clinics={clinicsWithCoords.length > 0 ? clinicsWithCoords : clinics}
          selectedClinic={selectedClinicAsSearchResult}
          loading={loading}
          failed={failed}
          onRetry={handleSearch}
          hasQuery={searchKeywords.trim() !== ''}
          isMobile={isMobile}
          onClinicSelect={handleClinicSelect}
        />
        <Box sx={{ position: { md: 'sticky' }, top: { md: 88 } }}>
          <MapSection
            clinics={clinics}
            selectedClinic={selectedClinicAsSearchResult}
            mapCenter={mapCenter}
            mapZoom={mapZoom}
            infoWindowOpen={infoWindowOpen}
            isMobile={isMobile}
            onMarkerClick={handleMarkerClick}
            onInfoWindowClose={handleInfoWindowClose}
            onMapLoad={onMapLoad}
            onMapUnmount={onMapUnmount}
            onClinicsWithCoordsChange={handleClinicsWithCoordsChange}
          />
        </Box>
      </Box>
    </Container>
  );
});

FindAClinic.displayName = 'FindAClinic';

export default FindAClinic;
