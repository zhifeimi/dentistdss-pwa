import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useParams } from 'react-router';
import { findClinicFeature, FOR_CLINICS_PATH } from '../../content/forClinics';
import NotFound from '../NotFound';
import { ClinicSignupActions, OtherFeatures, PageBreadcrumbs } from './shared';

/**
 * ClinicFeature: one feature page under /for-clinics/<slug>, rendered from
 * src/content/forClinics.ts. Unknown slugs render the Not Found page.
 */
const ClinicFeature: React.FC = () => {
  const { feature: slug } = useParams();
  const feature = findClinicFeature(slug);
  if (!feature) return <NotFound />;

  return (
    <Container component="main" maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <PageBreadcrumbs
        items={[{ name: 'Home', to: '/' }, { name: 'For clinics', to: FOR_CLINICS_PATH }, { name: feature.name }]}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 300px' },
          gap: { xs: 6, md: 8 },
          alignItems: 'start',
        }}
      >
        <Box sx={{ maxWidth: '65ch' }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: 'clamp(2rem, 1.4rem + 2.2vw, 3.125rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              maxWidth: '18ch',
            }}
          >
            {feature.heading}
          </Typography>
          <Typography sx={{ mt: 2.5, fontSize: '1rem', color: 'text.secondary', lineHeight: 1.65 }}>
            {feature.intro}
          </Typography>

          {feature.sections.map((section) => (
            <Box
              key={section.heading}
              component="section"
              sx={{ mt: 5, pt: 4, borderTop: 1, borderColor: 'divider' }}
            >
              <Typography variant="h2" component="h2">
                {section.heading}
              </Typography>
              {section.paragraphs.map((paragraph) => (
                <Typography key={paragraph} sx={{ mt: 2, fontSize: '1rem', lineHeight: 1.65 }}>
                  {paragraph}
                </Typography>
              ))}
              {section.bullets && (
                <Box component="ul" sx={{ pl: 2.5, mt: 2, mb: 0 }}>
                  {section.bullets.map((bullet) => (
                    <Typography
                      key={bullet}
                      component="li"
                      sx={{ mb: 1, fontSize: '1rem', lineHeight: 1.65 }}
                    >
                      {bullet}
                    </Typography>
                  ))}
                </Box>
              )}
            </Box>
          ))}

          <Box
            component="section"
            aria-labelledby="questions-heading"
            sx={{ mt: 6, pt: 4, borderTop: 1, borderColor: 'divider' }}
          >
            <Typography id="questions-heading" variant="h2" component="h2" sx={{ mb: 3 }}>
              Common questions
            </Typography>
            {feature.faqs.map(({ question, answer }) => (
              <Box key={question} sx={{ py: 2.5, borderTop: 1, borderColor: 'divider' }}>
                <Typography component="h3" sx={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.45 }}>
                  {question}
                </Typography>
                <Typography sx={{ mt: 0.75, fontSize: '1rem', color: 'text.secondary', lineHeight: 1.65 }}>
                  {answer}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 5, pt: 4, borderTop: 1, borderColor: 'divider' }}>
            <ClinicSignupActions />
          </Box>
        </Box>

        <Box component="aside" sx={{ position: { md: 'sticky' }, top: { md: 96 } }}>
          <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 700, mb: 1.5 }}>
            More for clinics
          </Typography>
          <OtherFeatures current={feature.slug} />
        </Box>
      </Box>
    </Container>
  );
};

export default ClinicFeature;
