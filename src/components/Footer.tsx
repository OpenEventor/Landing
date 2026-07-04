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

          <Stack direction="row" spacing={3} alignItems="center">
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
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
