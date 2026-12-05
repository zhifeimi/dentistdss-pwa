import React from 'react';
import { Link as RouterLink } from 'react-router';
import {
  Avatar,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Wordmark } from '../../shared/BrandMark';
import { getDisplayName, getInitials } from '../../../utils/dashboard/dashboardUtils';
import { roleMeta } from '../../../utils/dashboard/roleConfig';
import { User, UserRole, DashboardSection } from '../../../types';

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface SidebarProps {
  isSmUp: boolean;
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
  drawerWidth: number;
  currentUser?: User;
  activeRoleKey?: string | null;
  rolesWithComponents: Array<{
    key: UserRole;
    navigationSections: DashboardSection[];
  }>;
  setActiveRoleKey: (role: UserRole) => void;
  activeRoleSections: DashboardSection[];
  activeSectionKey: string;
  setActiveSectionKey: (sectionKey: string) => void;
}

/**
 * Sidebar: brand, the clinic and role the user is working as, the role's
 * sections, and who is signed in. Permanent from `sm` up, a drawer below.
 * Pure Atkinson Hyperlegible Next sans-serif throughout.
 */
const Sidebar: React.FC<SidebarProps> = ({
  isSmUp,
  mobileOpen,
  handleDrawerToggle,
  drawerWidth,
  currentUser,
  activeRoleKey,
  rolesWithComponents,
  setActiveRoleKey,
  activeRoleSections,
  activeSectionKey,
  setActiveSectionKey,
}) => {
  const avatarSrc = currentUser?.avatarUrl || currentUser?.photoURL || currentUser?.profilePicture || '';
  const roleLabel = activeRoleKey ? roleMeta[activeRoleKey as UserRole]?.label : undefined;

  const handleRoleChange = (_event: React.MouseEvent<HTMLElement>, nextRole: UserRole | null) => {
    if (nextRole) {
      setActiveRoleKey(nextRole);
    }
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      {/* Same height as the header so the two hairlines meet cleanly */}
      <Box
        sx={{
          minHeight: { xs: 56, sm: 64 },
          px: 2.5,
          display: 'flex',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box
          component={RouterLink}
          to="/"
          aria-label="DentistDSS home"
          sx={{ display: 'inline-flex', textDecoration: 'none', borderRadius: 1 }}
        >
          <Wordmark size={28} />
        </Box>
      </Box>

      {/* Where and as whom the user is working */}
      <Box sx={{ px: 2.5, pt: 2.25, pb: 1.75, borderBottom: 1, borderColor: 'divider' }}>
        {currentUser?.clinicName && (
          <Typography variant="subtitle2" noWrap title={currentUser.clinicName} sx={{ fontWeight: 700 }}>
            {currentUser.clinicName}
          </Typography>
        )}
        {rolesWithComponents.length > 1 ? (
          <ToggleButtonGroup
            exclusive
            size="small"
            fullWidth
            value={activeRoleKey ?? ''}
            onChange={handleRoleChange}
            aria-label="Switch role"
            sx={{
              mt: currentUser?.clinicName ? 1.25 : 0,
              display: 'flex',
              flexWrap: 'wrap',
              '& .MuiToggleButton-root': {
                flex: '1 1 auto',
                px: 1.25,
                py: 0.5,
                fontSize: '0.8125rem',
                lineHeight: 1.35,
                borderColor: 'divider',
                transition: `background-color 160ms ${EASE_OUT}, color 160ms ${EASE_OUT}, border-color 160ms ${EASE_OUT}`,
              },
            }}
          >
            {rolesWithComponents.map(({ key }) => (
              <ToggleButton key={key} value={key} aria-pressed={activeRoleKey === key}>
                {roleMeta[key]?.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        ) : (
          roleLabel && (
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', mt: currentUser?.clinicName ? 0.25 : 0 }}
            >
              {roleLabel}
            </Typography>
          )
        )}
      </Box>

      <List sx={{ flex: 1, overflow: 'auto', px: 1.5, py: 1.5 }}>
        {activeRoleSections.map((section) => {
          const selected = section.id === activeSectionKey;
          return (
            <ListItem key={section.id} disablePadding sx={{ mb: 0.35 }}>
              <ListItemButton
                selected={selected}
                aria-current={selected ? 'page' : undefined}
                onClick={() => {
                  setActiveSectionKey(section.id);
                  if (!isSmUp) handleDrawerToggle();
                }}
                sx={(theme) => ({
                  minHeight: 44,
                  px: 1.5,
                  borderRadius: 1,
                  boxShadow: selected ? `inset 3px 0 0 ${theme.palette.primary.main}` : 'none',
                  transition: `background-color 160ms ${EASE_OUT}, color 160ms ${EASE_OUT}`,
                })}
              >
                <ListItemIcon
                  sx={{
                    color: selected ? 'primary.main' : 'text.secondary',
                    minWidth: 34,
                    '& svg': { fontSize: 20 },
                  }}
                >
                  {section.icon}
                </ListItemIcon>
                <ListItemText
                  primary={section.label}
                  slotProps={{
                    primary: {
                      variant: 'body2',
                      sx: {
                        fontWeight: selected ? 650 : 500,
                        color: selected ? 'primary.main' : 'text.primary',
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Signed-in user */}
      <Box
        sx={{
          px: 2.5,
          py: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          borderTop: 1,
          borderColor: 'divider',
          bgcolor: 'var(--dss-surface-subtle, transparent)',
        }}
      >
        <Avatar
          src={avatarSrc}
          sx={(theme) => ({
            width: 36,
            height: 36,
            fontSize: '0.875rem',
            fontWeight: 650,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            color: 'primary.main',
          })}
        >
          {getInitials(currentUser)}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: 650 }}>
            {getDisplayName(currentUser)}
          </Typography>
          <Typography variant="caption" noWrap component="p" sx={{ m: 0, color: 'text.secondary' }}>
            {currentUser?.email}
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="dashboard navigation">
      <Drawer
        variant={isSmUp ? 'permanent' : 'temporary'}
        open={isSmUp ? true : mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            bgcolor: 'background.paper',
            borderRight: 1,
            borderColor: 'divider',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
