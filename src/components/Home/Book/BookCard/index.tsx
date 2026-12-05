import React from 'react';
import { Box, Button, Card, CardContent, CardMedia, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

interface Book {
  title: string;
  authors: string;
  description: string;
  imageUrl?: string;
  amazonLink: string;
}

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { title, authors, description, imageUrl, amazonLink } = book;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2.5,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        overflow: 'hidden',
        transition: 'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        '&:hover': {
          borderColor: 'primary.main',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 3,
          px: 2.5,
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: (theme) =>
            `var(--dss-surface-subtle, ${theme.palette.mode === 'light' ? '#EFF4F2' : '#11211E'})`,
        }}
      >
        <CardMedia
          component="img"
          // Fixed box (140×210) so covers loaded from Amazon do not shift the layout.
          width={140}
          height={210}
          loading="lazy"
          decoding="async"
          sx={{
            height: 210,
            width: 140,
            objectFit: 'contain',
            borderRadius: '4px',
            boxShadow: (theme) =>
              theme.palette.mode === 'light'
                ? '0 4px 14px rgba(11, 36, 32, 0.14)'
                : '0 4px 14px rgba(0, 0, 0, 0.45)',
          }}
          image={imageUrl || 'https://via.placeholder.com/140x210.png?text=Book+Cover'}
          alt={title}
        />
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'left',
          p: 2.5,
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontSize: '1rem',
            fontWeight: 650,
            lineHeight: 1.4,
            color: 'text.primary',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 0.75,
            color: 'text.secondary',
            lineHeight: 1.45,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {authors}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 1.25,
            color: 'text.secondary',
            lineHeight: 1.55,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            flexGrow: 1,
          }}
        >
          {description}
        </Typography>

        <Box sx={{ mt: 2.25, pt: 1.75, borderTop: 1, borderColor: 'divider' }}>
          <Button
            size="small"
            variant="text"
            href={amazonLink}
            target="_blank"
            rel="nofollow noopener noreferrer"
            endIcon={<OpenInNewIcon sx={{ fontSize: 16 }} />}
            sx={{ px: 0, minHeight: 32, justifyContent: 'flex-start' }}
          >
            View on Amazon
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default BookCard;
