import { AppBar, Toolbar, Box, Typography, Button, Container } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import LogoBadge from './LogoBadge'

const GITHUB_URL = 'https://github.com/OpenEventor/OpenEventor'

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
        <Toolbar disableGutters sx={{ gap: 1.5 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              color: 'text.primary',
            }}
          >
            <LogoBadge size={36} />
            <Typography variant="h6" fontWeight={800} letterSpacing="-0.01em">
              OpenEventor
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Button component={RouterLink} to="/" sx={{ color: 'text.primary', fontWeight: 600 }}>
            Main
          </Button>
          <Button component={RouterLink} to="/downloads" sx={{ color: 'text.primary', fontWeight: 600 }}>
            Downloads
          </Button>
          <Button
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'inline-flex' } }}
          >
            GitHub
          </Button>
          <Button
            component={RouterLink}
            to="/privacy"
            sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Privacy
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
