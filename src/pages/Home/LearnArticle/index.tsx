import React from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import {
  alpha,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Link,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router';
import { articlePath, findArticle, relatedArticles } from '../../../content/articles';
import { OPEN_DENTABOT_EVENT } from '../../../components/Home/Helper';
import NotFound from '../../NotFound';

// Article bodies, bundled into this route's chunk so the prerendered HTML
// carries the full text. Only top-level files: ./drafts is never published.
const BODIES = import.meta.glob<string>('../../../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const bodyFor = (slug: string): string | undefined => BODIES[`../../../content/articles/${slug}.md`];

// UTC keeps the build-time render and the browser on the same date.
const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${iso}T00:00:00Z`));

const markdown: Components = {
  p: ({ children }) => (
    <Typography component="p" sx={{ mb: 2.5, fontSize: '1rem', lineHeight: 1.75 }}>
      {children}
    </Typography>
  ),
  h2: ({ children }) => (
    <Typography variant="h5" component="h2" sx={{ mt: 5, mb: 1.5 }}>
      {children}
    </Typography>
  ),
  h3: ({ children }) => (
    <Typography component="h3" sx={{ mt: 3.5, mb: 1, fontSize: '1rem', fontWeight: 700, lineHeight: 1.45 }}>
      {children}
    </Typography>
  ),
  ul: ({ children }) => <Box component="ul" sx={{ pl: 3, mt: 0, mb: 2.5 }}>{children}</Box>,
  ol: ({ children }) => <Box component="ol" sx={{ pl: 3, mt: 0, mb: 2.5 }}>{children}</Box>,
  li: ({ children }) => (
    <Typography component="li" sx={{ mb: 1, fontSize: '1rem', lineHeight: 1.75 }}>
      {children}
    </Typography>
  ),
  a: ({ href, children }) => (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </Link>
  ),
};

// Emergency medical care versus urgent dental care, as healthdirect and the
// NHS separate them (docs/seo/article-review-2026-11-03.md).
const URGENT_HELP = [
  "Call 000 for breathing difficulty, heavy bleeding you can't control, or severe mouth or neck swelling that makes breathing or swallowing difficult.",
  'Seek emergency medical care for swelling around the eye or neck.',
  'Seek urgent dental care for severe or worsening dental pain, facial swelling, fever, or minor bleeding that keeps going.',
] as const;

const relatedCardSx = {
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '14px',
  bgcolor: 'background.paper',
  border: 1,
  borderColor: 'divider',
  overflow: 'hidden',
  transition:
    'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
  '&:hover': {
    borderColor: 'primary.main',
    transform: 'translateY(-1px)',
    '& .learn-card-media': {
      transform: 'scale(1.025)',
    },
  },
} as const;

/**
 * LearnArticle: one oral health guide at /learn/<slug>, with breadcrumbs,
 * dates, related guides, and a calm path to find a clinic. Metadata and
 * structured data come from the SEO registry (src/seo/pages.ts) via RouteSeo.
 */
const LearnArticle: React.FC = () => {
  const { slug } = useParams();
  const article = findArticle(slug);
  const body = article && bodyFor(article.slug);
  if (!article || !body) return <NotFound />;

  const related = relatedArticles(article);
  const updated = article.dateModified !== article.datePublished;

  return (
    <Container
      component="main"
      maxWidth="md"
      sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">Home</Link>
        <Link component={RouterLink} to="/learn" underline="hover" color="inherit">Learn</Link>
        <Typography color="text.primary" aria-current="page">{article.title}</Typography>
      </Breadcrumbs>

      <Box component="article">
        <Typography variant="h2" component="h1">
          {article.title}
        </Typography>
        <Typography
          sx={{
            mt: 2,
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'text.secondary',
            maxWidth: '65ch',
          }}
        >
          {article.description}
        </Typography>

        <Box sx={{ mt: 2.5, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            By the DentistDSS team · Published{' '}
            <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
            {updated && (
              <>
                {' · '}Updated{' '}
                <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
              </>
            )}
            {article.tags.length > 0 && ` · ${article.tags.join(' · ')}`}
          </Typography>
          {article.reviewer && (
            <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
              Reviewed by {article.reviewer.name}, {article.reviewer.credentials}
            </Typography>
          )}
        </Box>

        <Box
          sx={{
            width: '100%',
            aspectRatio: '3 / 2',
            overflow: 'hidden',
            borderRadius: '14px',
            border: 1,
            borderColor: 'divider',
            bgcolor: 'var(--dss-surface-subtle)',
            my: 4,
          }}
        >
          <Box
            component="img"
            src={article.image.src}
            alt={article.image.alt}
            fetchPriority="high"
            sx={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: article.image.height > article.image.width ? 'center 25%' : 'center',
            }}
          />
        </Box>

        <Box sx={{ maxWidth: '65ch' }}>
          <ReactMarkdown components={markdown}>{body}</ReactMarkdown>
        </Box>

        {article.references.length > 0 && (
          <Box
            component="section"
            aria-labelledby="sources-heading"
            sx={{ mt: 5, pt: 3.5, borderTop: 1, borderColor: 'divider', maxWidth: '65ch' }}
          >
            <Typography
              id="sources-heading"
              component="h2"
              sx={{ mb: 1.5, fontSize: '1rem', fontWeight: 700 }}
            >
              Sources
            </Typography>
            <Box component="ol" sx={{ pl: 3, m: 0 }}>
              {article.references.map((reference) => (
                <Typography
                  key={reference.url}
                  component="li"
                  variant="body2"
                  sx={{ mb: 0.75, color: 'text.secondary', lineHeight: 1.6 }}
                >
                  <Link href={reference.url} target="_blank" rel="noopener noreferrer">
                    {reference.title}
                  </Link>
                  , {reference.publisher}
                </Typography>
              ))}
            </Box>
          </Box>
        )}

        {/* Emergencies first, before any booking or chatbot invitation. */}
        <Box
          component="aside"
          aria-labelledby="urgent-help-heading"
          sx={{
            mt: 5,
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: 2.5,
            border: 1,
            borderColor: (theme) => alpha(theme.palette.secondary.main, 0.35),
            borderLeftWidth: 4,
            borderLeftColor: 'secondary.main',
            bgcolor: (theme) =>
              alpha(theme.palette.secondary.main, theme.palette.mode === 'light' ? 0.055 : 0.12),
          }}
        >
          <Typography
            id="urgent-help-heading"
            component="h2"
            sx={{ mb: 1.5, fontSize: '1rem', fontWeight: 700, color: 'text.primary' }}
          >
            When to get urgent help
          </Typography>
          <Box component="ul" sx={{ pl: 3, my: 0, maxWidth: '65ch' }}>
            {URGENT_HELP.map((line) => (
              <Typography key={line} component="li" sx={{ mb: 1, fontSize: '1rem', lineHeight: 1.65 }}>
                {line}
              </Typography>
            ))}
          </Box>
          <Typography variant="body2" sx={{ mt: 1.75, color: 'text.secondary' }}>
            This guide is general information, not a diagnosis or treatment plan.
          </Typography>
        </Box>
      </Box>

      <Box
        component="section"
        aria-labelledby="next-step-heading"
        sx={{
          mt: 6,
          p: { xs: 3, sm: 4 },
          borderRadius: 2.5,
          border: 1,
          borderColor: 'divider',
          bgcolor: (theme) =>
            `var(--dss-surface-subtle, ${theme.palette.mode === 'light' ? '#EFF4F2' : '#11211E'})`,
        }}
      >
        <Typography id="next-step-heading" variant="h5" component="h2">
          Need to see a dentist?
        </Typography>
        <Typography sx={{ mt: 1.25, fontSize: '1rem', lineHeight: 1.65, color: 'text.secondary', maxWidth: '58ch' }}>
          Search clinics by suburb or treatment and book an open time online. Dentabot can answer
          general questions, though it cannot help in an emergency.
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 2.75, flexWrap: 'wrap' }}>
          <Button component={RouterLink} to="/find-a-clinic" variant="contained" size="large">
            Find a clinic
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event(OPEN_DENTABOT_EVENT));
              }
            }}
          >
            Ask Dentabot
          </Button>
        </Box>
      </Box>

      {related.length > 0 && (
        <Box
          component="section"
          aria-labelledby="related-heading"
          sx={{ mt: 7, pt: 5, borderTop: 1, borderColor: 'divider' }}
        >
          <Typography id="related-heading" variant="h5" component="h2" sx={{ mb: 2.5 }}>
            Related guides
          </Typography>
          <Grid container spacing={2.5}>
            {related.map((other) => (
              <Grid key={other.slug} size={{ xs: 12, sm: 4 }}>
                <Card sx={relatedCardSx}>
                  <CardActionArea
                    component={RouterLink}
                    to={articlePath(other)}
                    sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        aspectRatio: '3 / 2',
                        overflow: 'hidden',
                        bgcolor: 'var(--dss-surface-subtle)',
                        flexShrink: 0,
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={other.image.card}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="learn-card-media"
                        sx={{
                          width: '100%',
                          height: '100%',
                          display: 'block',
                          objectFit: 'cover',
                          objectPosition:
                            other.image.height > other.image.width ? 'center 25%' : 'center',
                          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                    </Box>
                    <CardContent sx={{ flexGrow: 1, p: 2.25 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {other.tags.slice(0, 2).join(' · ')}
                      </Typography>
                      <Typography
                        component="h3"
                        sx={{ mt: 0.75, fontSize: '1rem', fontWeight: 650, lineHeight: 1.4, color: 'text.primary' }}
                      >
                        {other.title}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Box sx={{ mt: 5 }}>
        <Link component={RouterLink} to="/learn">← All oral health guides</Link>
      </Box>
    </Container>
  );
};

export default LearnArticle;
