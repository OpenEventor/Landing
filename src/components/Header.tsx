import { AppBar, Toolbar, Box, Typography, Button, Container } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import LogoBadge from './LogoBadge'

export default function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        backdropFilter: 'saturate(180%) blur(12px)',
        backgroundColor: 'rgba(255, 255, 255, 0.82)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              color: 'text.primary',
              flexShrink: 0,
            }}
          >
            <LogoBadge size={36} />
            <Typography variant="h6" fontWeight={800} letterSpacing="-0.01em">
              OpenEventor
            </Typography>
          </Box>

          {/* Nav: right-aligned on desktop, horizontally scrollable on mobile so
              it never wraps / breaks the header. */}
          <Box
            sx={{
              flexGrow: 1,
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'flex-start', sm: 'flex-end' },
              gap: { xs: 0, sm: 0.5 },
              overflowX: 'auto',
              flexWrap: 'nowrap',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            <Button component={RouterLink} to="/" sx={{ flexShrink: 0, color: 'text.primary', fontWeight: 600 }}>
              Main
            </Button>
            <Button
              component={RouterLink}
              to="/downloads"
              sx={{ flexShrink: 0, color: 'text.primary', fontWeight: 600 }}
            >
              Downloads
            </Button>
            <Button href="https://blog.openeventor.com" sx={{ flexShrink: 0, color: 'text.primary', fontWeight: 600 }}>
              Blog
            </Button>
            <Button component={RouterLink} to="/privacy" sx={{ flexShrink: 0, color: 'text.secondary' }}>
              Privacy
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
