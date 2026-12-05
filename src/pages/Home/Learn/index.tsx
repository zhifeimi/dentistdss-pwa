import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { ARTICLE_TAGS, ARTICLES, articlePath } from '../../../content/articles';

const ALL_TOPICS = 'all';

const editorialCardSx = {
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
    transform: 'translateY(-2px)',
    '& .learn-card-media': {
      transform: 'scale(1.025)',
    },
  },
} as const;

/**
 * Learn: hub for oral health guides. Opens directly into the topic tabs,
 * an asymmetric editorial lead guide, and the remaining guide grid.
 */
const Learn: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>(ALL_TOPICS);

  const filteredArticles = selectedTopic === ALL_TOPICS
    ? ARTICLES
    : ARTICLES.filter((article) => article.tags.includes(selectedTopic));

  const [leadArticle, ...otherArticles] = filteredArticles;

  return (
    <Container
      component="main"
      maxWidth="lg"
      sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Typography variant="h2" component="h1">
        Oral health guides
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
        Clear, evidence-informed guides to common dental concerns, everyday care, and when to book
        an exam.
      </Typography>

      <Box sx={{ mt: 3.5, mb: 4.5, borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={selectedTopic}
          onChange={(_event, value: string) => setSelectedTopic(value)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Filter by topic"
        >
          <Tab value={ALL_TOPICS} label="All topics" />
          {ARTICLE_TAGS.map((tag) => (
            <Tab key={tag} value={tag} label={tag} />
          ))}
        </Tabs>
      </Box>

      {filteredArticles.length === 0 ? (
        <Box
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 2.5,
            border: 1,
            borderColor: 'divider',
            bgcolor: (theme) =>
              `var(--dss-surface-subtle, ${theme.palette.mode === 'light' ? '#EFF4F2' : '#11211E'})`,
          }}
        >
          <Typography sx={{ fontSize: '1rem', fontWeight: 650, color: 'text.primary' }}>
            No guides match that topic yet
          </Typography>
          <Button variant="outlined" onClick={() => setSelectedTopic(ALL_TOPICS)} sx={{ mt: 2 }}>
            Show all topics
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {leadArticle && (
            <Grid size={{ xs: 12 }} key={leadArticle.slug}>
              <Card sx={editorialCardSx}>
                <CardActionArea
                  component={RouterLink}
                  to={articlePath(leadArticle)}
                  sx={{
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
                    alignItems: 'stretch',
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      height: { xs: 220, sm: 280, md: 340 },
                      overflow: 'hidden',
                      bgcolor: 'var(--dss-surface-subtle)',
                      flexShrink: 0,
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={leadArticle.image.card}
                      alt={leadArticle.image.alt}
                      loading="eager"
                      decoding="async"
                      className="learn-card-media"
                      sx={{
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        objectFit: 'cover',
                        objectPosition:
                          leadArticle.image.height > leadArticle.image.width
                            ? 'center 25%'
                            : 'center',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                  </Box>
                  <CardContent
                    sx={{
                      p: { xs: 2.5, sm: 3.5, md: 4.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {leadArticle.tags.join(' · ')}
                    </Typography>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{ mt: 1.25, color: 'text.primary', lineHeight: 1.28 }}
                    >
                      {leadArticle.title}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 1.5,
                        fontSize: '1rem',
                        lineHeight: 1.65,
                        color: 'text.secondary',
                        maxWidth: '52ch',
                      }}
                    >
                      {leadArticle.description}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mt: 3, color: 'primary.main', fontWeight: 650 }}
                    >
                      Read the guide →
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          )}

          {otherArticles.map((article, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={article.slug}>
              <Card sx={editorialCardSx}>
                <CardActionArea
                  component={RouterLink}
                  to={articlePath(article)}
                  sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                  }}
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
                      image={article.image.card}
                      alt={article.image.alt}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="learn-card-media"
                      sx={{
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        objectFit: 'cover',
                        objectPosition:
                          article.image.height > article.image.width ? 'center 25%' : 'center',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                  </Box>
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      p: 2.75,
                    }}
                  >
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {article.tags.join(' · ')}
                    </Typography>
                    <Typography
                      component="h2"
                      sx={{
                        mt: 1,
                        mb: 1,
                        fontSize: '1rem',
                        fontWeight: 650,
                        lineHeight: 1.4,
                        color: 'text.primary',
                      }}
                    >
                      {article.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2.25, flexGrow: 1 }}
                    >
                      {article.description}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 650 }}>
                      Read the guide →
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Learn;
