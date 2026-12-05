import { Box } from '@mui/material';
import React from 'react';
import { useLocation } from 'react-router';
import Header from '../../components/Home/Header';
import FloatingChatHelper from '../../components/Home/Helper';
import Footer from '../../components/Footer';
import { RouteSeo } from '../../seo/Seo';

interface HomeProps {
  children?: React.ReactNode;
  isMobile: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

/** Public layout: page metadata, fixed header, page content, Dentabot helper, footer. */
const Home: React.FC<HomeProps> = ({ children, isMobile, darkMode, toggleDarkMode }) => {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          pt: isHomePage ? 0 : { xs: '60px', md: '68px' },
          minHeight: '70vh',
        }}
      >
        <RouteSeo />
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} isMobile={isMobile} />
        {children}
        <FloatingChatHelper darkMode={darkMode} toggleDarkMode={toggleDarkMode} isMobile={isMobile} />
      </Box>
      <Footer />
    </>
  );
};

export default Home;
