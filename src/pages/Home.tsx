import { Box, Container, Typography, Button, Stack } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import LogoBadge from '../components/LogoBadge'
import ScreenshotTabs from '../components/ScreenshotTabs'

const HERO_SHOTS: { src: string; side: boolean }[] = [
  { src: '/screenshots/iphone-hub.png', side: true },
  { src: '/screenshots/iphone-monitor.png', side: false },
  { src: '/screenshots/iphone-protocols.png', side: true },
]

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Fully offline',
    body: 'Run an entire event with no internet connection. Nothing depends on the cloud.',
  },
  {
    title: 'Import & export the database',
    body: 'Your whole event lives in a single SQLite file you can back up, move between devices, or share.',
  },
  {
    title: 'Live punch monitor',
    body: 'Watch punches arrive in real time as competitors pass each control point.',
  },
  {
    title: 'Start & results protocols (PDF)',
    body: 'Generate clean start lists and result protocols and export them as PDF, ready to print or post.',
  },
  {
    title: 'Works with timing hardware',
    body: 'Receive punches from timing systems over your local network — no external servers involved.',
  },
]

function CheckIcon() {
  return (
    <Box
      sx={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        bgcolor: 'primary.main',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mt: '2px',
      }}
    >
      <Box component="svg" viewBox="0 0 24 24" sx={{ width: 16, height: 16, fill: '#fff' }}>
        <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </Box>
    </Box>
  )
}

export default function Home() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      {/* Hero */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          pt: { xs: 6, md: 11 },
          pb: { xs: 6, md: 10 },
          background:
            'radial-gradient(1100px 520px at 50% -10%, rgba(216,112,0,0.10), rgba(216,112,0,0) 70%)',
        }}
      >
        <Container maxWidth="md">
          <Stack spacing={3} alignItems="center" textAlign="center">
            <LogoBadge size={92} />

            <Typography
              variant="h1"
              sx={{ fontSize: { xs: '2.6rem', md: '4rem' }, lineHeight: 1.05 }}
            >
              OpenEventor
            </Typography>

            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 660, fontWeight: 400, fontSize: { xs: '1.1rem', md: '1.35rem' } }}
            >
              Offline sports-event timing for orienteering and endurance sports — on your iPhone
              and iPad.
            </Typography>

            <Box sx={{ pt: 2 }}>
              <Button
                component={RouterLink}
                to="/downloads"
                variant="contained"
                size="large"
                sx={{ px: 4, py: 1.5, fontSize: '1.05rem' }}
              >
                Downloads
              </Button>
            </Box>

            {/* Hero screenshot cluster */}
            <Box
              sx={{
                pt: { xs: 5, md: 7 },
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                gap: { xs: 1.5, md: 2.5 },
                width: '100%',
              }}
            >
              {HERO_SHOTS.map((s) => (
                <Box
                  key={s.src}
                  component="img"
                  src={s.src}
                  alt=""
                  sx={{
                    display: s.side ? { xs: 'none', sm: 'block' } : 'block',
                    width: { xs: 172, sm: 182, md: 214 },
                    height: 'auto',
                    borderRadius: 3,
                    boxShadow: '0 18px 48px rgba(0,0,0,0.16)',
                    transform: s.side ? 'none' : { xs: 'none', sm: 'translateY(-16px)' },
                  }}
                />
              ))}
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Screenshots — iPhone / iPad / Web tabs */}
      <ScreenshotTabs />

      {/* Features */}
      <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="md">
          <Typography variant="h3" textAlign="center" sx={{ mb: { xs: 4, md: 6 } }}>
            Built for the finish line
          </Typography>

          <Stack spacing={{ xs: 3, md: 3.5 }}>
            {FEATURES.map((f) => (
              <Stack key={f.title} direction="row" spacing={2} alignItems="flex-start">
                <CheckIcon />
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    {f.title}
                  </Typography>
                  <Typography color="text.secondary">{f.body}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>

      <Box sx={{ flexGrow: 1 }} />
      <Footer />
    </Box>
  )
}
