import React, { memo } from 'react';
import {
  alpha,
  CircularProgress,
  Fab,
  Tooltip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/ChatBubbleOutlineRounded';

interface FloatingChatButtonProps {
  readonly isOpen: boolean;
  readonly isLoading: boolean;
  readonly onClick: () => void;
}

const MOTION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const FloatingChatButton: React.FC<FloatingChatButtonProps> = memo(({
  isOpen,
  isLoading,
  onClick,
}) => {
  const theme = useTheme();
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const renderButtonContent = () => {
    if (isLoading) {
      return <CircularProgress size={isSmallMobile ? 20 : 24} color="inherit" />;
    }

    return <ChatIcon sx={{ fontSize: { xs: '1.3rem', sm: '1.45rem' } }} />;
  };

  return (
    <Tooltip
      title="Chat with Dentabot"
      arrow
      placement="left"
      enterDelay={400}
      leaveDelay={180}
    >
      <span>
        {/* Wrapper span needed for disabled Tooltip */}
        <Fab
          color="primary"
          aria-label="chat"
          aria-expanded={isOpen}
          onClick={onClick}
          size={isSmallMobile ? 'medium' : 'large'}
          disabled={isLoading}
          sx={{
            width: { xs: 50, sm: 56 },
            height: { xs: 50, sm: 56 },
            border: `1px solid ${alpha(theme.palette.common.white, 0.16)}`,
            transition: `background-color 180ms ${MOTION_EASE}, transform 180ms ${MOTION_EASE}, box-shadow 180ms ${MOTION_EASE}`,
            '&:hover': {
              transform: 'translateY(-1px)',
            },
          }}
        >
          {renderButtonContent()}
        </Fab>
      </span>
    </Tooltip>
  );
});

FloatingChatButton.displayName = 'FloatingChatButton';

export default FloatingChatButton;
