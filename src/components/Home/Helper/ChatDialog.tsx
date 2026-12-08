import React, { memo, useEffect, useRef } from 'react';
import {
  Alert,
  alpha,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import type { ChatMessage, ChatState } from '../../../hooks/useChatState';
import MarkdownMessage from '../../shared/ChatComponents/MarkdownMessage';

const MOTION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface ChatDialogProps {
  readonly isOpen: boolean;
  readonly messages: readonly ChatMessage[];
  readonly chatState: ChatState;
  readonly inputValue: string;
  readonly onClose: () => void;
  readonly onInputChange: (value: string) => void;
  readonly onSubmit: (message: string) => void;
  readonly onClearError: () => void;
}

const MessageItem = memo<{ message: ChatMessage }>(({ message }) => {
  const theme = useTheme();
  const isUser = message.sender === 'user';

  const getMessageStyles = () => {
    if (message.error) {
      return {
        bgcolor: alpha(theme.palette.error.main, 0.08),
        color: theme.palette.error.main,
        border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
      };
    }

    if (isUser) {
      return {
        bgcolor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        border: '1px solid transparent',
      };
    }

    return {
      bgcolor: theme.palette.background.paper,
      color: theme.palette.text.primary,
      border: `1px solid ${theme.palette.divider}`,
    };
  };

  return (
    <Box
      sx={{
        px: 1.75,
        py: 1.25,
        borderRadius: isUser ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
        maxWidth: '84%',
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        ...getMessageStyles(),
        position: 'relative',
      }}
    >
      {isUser || message.error || !message.text ? (
        <Typography variant="body2" sx={{ color: 'inherit', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
          {message.text || (message.isStreaming ? 'Thinking…' : '')}
        </Typography>
      ) : (
        <Box sx={{ typography: 'body2' }}>
          <MarkdownMessage>{message.text}</MarkdownMessage>
        </Box>
      )}

      {message.isStreaming && (
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.75, gap: 1 }}>
          <CircularProgress size={12} color="inherit" />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Typing…
          </Typography>
        </Box>
      )}
    </Box>
  );
});

MessageItem.displayName = 'MessageItem';

const WelcomeMessage = memo(() => (
  <Box
    sx={{
      my: 'auto',
      px: 2,
      py: 3,
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 1,
    }}
  >
    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
      Hi there! How can I help you today?
    </Typography>
    <Typography variant="caption" sx={{ color: 'text.secondary', maxWidth: '30ch', lineHeight: 1.5 }}>
      Ask about symptoms, routine care, or how to book with a clinic. General guidance only, not a
      clinical diagnosis.
    </Typography>
  </Box>
));

WelcomeMessage.displayName = 'WelcomeMessage';

const ChatInputForm = memo<{
  inputValue: string;
  isLoading: boolean;
  onInputChange: (value: string) => void;
  onSubmit: (message: string) => void;
}>(({ inputValue, isLoading, onInputChange, onSubmit }) => {
  const theme = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSubmit(inputValue.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 1.25,
        display: 'flex',
        alignItems: 'center',
        borderTop: `1px solid ${theme.palette.divider}`,
        bgcolor: 'background.paper',
        gap: 1,
      }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder={isLoading ? 'Processing…' : 'Type your message…'}
        variant="outlined"
        value={inputValue}
        onChange={(e) => onInputChange(e.target.value)}
        disabled={isLoading}
        onKeyDown={handleKeyDown}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
          },
        }}
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={isLoading || !inputValue.trim()}
        sx={{
          minWidth: 42,
          minHeight: 40,
          px: 1.5,
          transition: `background-color 180ms ${MOTION_EASE}, color 180ms ${MOTION_EASE}`,
        }}
        aria-label="send message"
      >
        {isLoading ? <CircularProgress size={18} color="inherit" /> : <SendIcon fontSize="small" />}
      </Button>
    </Box>
  );
});

ChatInputForm.displayName = 'ChatInputForm';

const ChatDialog: React.FC<ChatDialogProps> = ({
  isOpen,
  messages,
  chatState,
  inputValue,
  onClose,
  onInputChange,
  onSubmit,
  onClearError,
}) => {
  const theme = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) {
    return null;
  }

  return (
    <Paper
      elevation={8}
      role="dialog"
      aria-label="Dentabot"
      sx={{
        position: 'absolute',
        bottom: { xs: 62, sm: 70 },
        right: 0,
        width: { xs: 'min(320px, calc(100vw - 32px))', sm: 348, md: 364 },
        height: { xs: 380, sm: 440 },
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 3,
        bgcolor: 'background.paper',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          px: 2,
          py: 1.75,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 650, lineHeight: 1.25 }}>
            Dentabot
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: alpha(theme.palette.primary.contrastText, 0.84), display: 'block' }}
          >
            Dental guidance assistant
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={onClose}
          sx={{
            color: 'primary.contrastText',
            transition: `background-color 180ms ${MOTION_EASE}`,
            '&:hover': {
              bgcolor: alpha(theme.palette.primary.contrastText, 0.14),
            },
          }}
          aria-label="close chat"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Error Alert */}
      {chatState.hasError && chatState.error && (
        <Alert
          severity="error"
          onClose={onClearError}
          sx={{ mx: 1.5, mt: 1.5, mb: 0, fontSize: '0.875rem' }}
        >
          {chatState.error}
        </Alert>
      )}

      {/* Messages Area */}
      <Box
        sx={{
          flexGrow: 1,
          p: 2,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 1.25,
          bgcolor:
            theme.palette.mode === 'dark'
              ? 'var(--dss-surface-subtle, #11211E)'
              : 'var(--dss-surface-subtle, #EFF4F2)',
        }}
      >
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}

        {messages.length === 0 && !chatState.isLoading && <WelcomeMessage />}

        <div ref={messagesEndRef} />
      </Box>

      {/* Input Form */}
      <ChatInputForm
        inputValue={inputValue}
        isLoading={chatState.isLoading}
        onInputChange={onInputChange}
        onSubmit={onSubmit}
      />
    </Paper>
  );
};

export default ChatDialog;
