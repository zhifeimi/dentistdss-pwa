import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useLocation } from 'react-router';
import HeroSection from './sections/HeroSection';
import HowItWorks from './sections/HowItWorks';
import DentabotSection from './sections/DentabotSection';
import GuidesPreviewSection from './sections/GuidesPreviewSection';
import ForClinics from './sections/ForClinics';

/**
 * Welcome: the public home page. Patient-first flow (monumental daylight hero
 * and interactive care preview, booking sequence, Dentabot sanctuary, oral
 * health guides) leading into the deep harbour-pine practice chapter. Sections
 * stay in this route chunk so /#for-clinics scrolls immediately.
 */
const Welcome: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <Box component="main">
      <HeroSection />
      <HowItWorks />
      <DentabotSection />
      <GuidesPreviewSection />
      <ForClinics />
    </Box>
  );
};

export default Welcome;
