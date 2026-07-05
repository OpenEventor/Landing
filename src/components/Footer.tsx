import { Box, Container, Typography, Link, Stack } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import LogoBadge from './LogoBadge'

const GITHUB_URL = 'https://github.com/OpenEventor/OpenEventor'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        py: 5,
        mt: 8,
        bgcolor: '#fafafa',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={1.25} alignItems="center">
            <LogoBadge size={32} />
            <Typography variant="body2" color="text.secondary">
              © {year} OpenEventor
            </Typography>
          </Stack>

          <Stack direction="row" spacing={{ xs: 2, sm: 3 }} alignItems="center" flexWrap="wrap" useFlexGap>
            <Link
              component={RouterLink}
              to="/"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              Main
            </Link>
            <Link
              component={RouterLink}
              to="/downloads"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              Downloads
            </Link>
            <Link
              component={RouterLink}
              to="/privacy"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              Privacy Policy
            </Link>
            <Link
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              GitHub
            </Link>
            <Link
              href="https://reddit.com/r/openeventor"
              target="_blank"
              rel="noopener noreferrer"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              Reddit
            </Link>
            <Link
              href="https://t.me/openeventor"
              target="_blank"
              rel="noopener noreferrer"
              color="text.secondary"
              underline="hover"
              variant="body2"
            >
              Telegram
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
