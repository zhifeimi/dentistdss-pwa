import React from 'react';
import { Box } from '@mui/material';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

const components: Components = {
  a: ({ node: _node, ...props }) => <a {...props} target='_blank' rel='noopener noreferrer' />,
};

/**
 * Renders AI chat replies as Markdown. The text comes from a language model, so
 * raw HTML stays escaped (react-markdown's default) and images are dropped: an
 * image would fetch a model-chosen URL with no click, which can leak the chat.
 */
const MarkdownMessage: React.FC<{ readonly children: string }> = ({ children }) => (
  <Box
    sx={{
      color: 'inherit',
      fontSize: 'inherit',
      lineHeight: 1.55,
      overflowWrap: 'anywhere',
      '& > :first-of-type': { mt: 0 },
      '& > :last-child': { mb: 0 },
      '& p': { my: 1 },
      '& ul, & ol': { my: 1, pl: 2.5 },
      '& li + li': { mt: 0.5 },
      '& h1, & h2, & h3, & h4': { fontSize: '1em', fontWeight: 700, mt: 1.5, mb: 0.5 },
      '& a': { color: 'inherit', textDecoration: 'underline' },
      '& code': {
        fontFamily: 'monospace',
        fontSize: '0.9em',
        px: 0.5,
        borderRadius: 0.5,
        bgcolor: 'action.hover',
      },
      '& pre': { my: 1, p: 1, borderRadius: 1, bgcolor: 'action.hover', overflowX: 'auto' },
      '& pre code': { p: 0, bgcolor: 'transparent' },
      '& blockquote': { my: 1, pl: 1.5, ml: 0, borderLeft: 3, borderColor: 'divider' },
      '& table': { my: 1, borderCollapse: 'collapse', display: 'block', overflowX: 'auto' },
      '& th, & td': { border: 1, borderColor: 'divider', px: 1, py: 0.5, textAlign: 'left' },
    }}
  >
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components} disallowedElements={['img']}>
      {children}
    </ReactMarkdown>
  </Box>
);

export default MarkdownMessage;
