import React from 'react';
import { Box, Container, Link, Typography, useTheme } from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router';
import { Article, articlePath, ARTICLES } from '../../../../content/articles';

const FEATURED_SLUGS = ['gum-disease', 'cavities', 'tooth-sensitivity'] as const;

const FEATURED_GUIDES: Article[] = FEATURED_SLUGS.flatMap((slug) => {
  const article = ARTICLES.find((entry) => entry.slug === slug);
  return article ? [article] : [];
});

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * GuidesPreviewSection: curated 3-column editorial strip introducing flagship
 * plain-English oral health guides from /learn.
 */
const GuidesPreviewSection: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const subtleBg = `var(--dss-surface-subtle, ${isDark ? '#11211E' : '#EFF4F2'})`;

  return (
    <Box
      component="section"
      aria-labelledby="oral-health-guides-heading"
      sx={{
        bgcolor: subtleBg,
        borderTop: 1,
        borderColor: 'divider',
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 2,
            mb: { xs: 4.5, md: 6 },
          }}
        >
          <Typography
            id="oral-health-guides-heading"
            variant="h2"
            sx={{ color: 'text.primary', maxWidth: '24ch' }}
          >
            Guides to oral health
          </Typography>
          <Link
            component={RouterLink}
            to="/learn"
            underline="hover"
            sx={{
              fontSize: '1rem',
              fontWeight: 600,
              color: 'primary.main',
              whiteSpace: 'nowrap',
            }}
          >
            Browse all guides
          </Link>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: { xs: 4.5, md: 4.5 },
          }}
        >
          {FEATURED_GUIDES.map((article) => (
            <Box
              key={article.slug}
              component={RouterLink}
              to={articlePath(article)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                color: 'inherit',
                minWidth: 0,
                '&:hover .guide-photo': {
                  transform: 'scale(1.025)',
                },
                '&:hover .guide-title': {
                  color: 'primary.main',
                },
                '&:hover .guide-arrow': {
                  transform: 'translateX(4px)',
                },
                '&:focus-visible': {
                  outline: `2px solid ${theme.palette.primary.main}`,
                  outlineOffset: 6,
                  borderRadius: 2,
                },
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  aspectRatio: '3 / 2',
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'divider',
                  mb: 2,
                }}
              >
                <Box
                  component="img"
                  className="guide-photo"
                  src={article.image.card}
                  alt={article.image.alt}
                  loading="lazy"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: `transform 220ms ${EASE}`,
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: '0.875rem',
                  color: 'text.secondary',
                  lineHeight: 1.45,
                  mb: 0.75,
                }}
              >
                {article.tags.slice(0, 2).join(' · ')}
              </Typography>

              <Typography
                component="h3"
                className="guide-title"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'text.primary',
                  lineHeight: 1.4,
                  mb: 1,
                  transition: `color 180ms ${EASE}`,
                }}
              >
                {article.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: '1rem',
                  color: 'text.secondary',
                  lineHeight: 1.6,
                  mb: 1.75,
                  flexGrow: 1,
                }}
              >
                {article.description}
              </Typography>

              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  color: 'primary.main',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                }}
              >
                <span>Read guide</span>
                <ArrowForwardIcon
                  className="guide-arrow"
                  aria-hidden
                  sx={{
                    fontSize: 16,
                    transition: `transform 180ms ${EASE}`,
                  }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default GuidesPreviewSection;
