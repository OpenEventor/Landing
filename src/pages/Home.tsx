import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import LogoBadge from '../components/LogoBadge'
import AppStoreBadge from '../components/AppStoreBadge'

const GITHUB_URL = 'https://github.com/OpenEventor/OpenEventor'

const SCREENSHOTS = [
  { src: '/screenshots/en-02-event-hub.png', caption: 'Event hub' },
  { src: '/screenshots/en-03-issues.png', caption: 'Issue resolver' },
  { src: '/screenshots/en-04-competitors.png', caption: 'Competitor list' },
  { src: '/screenshots/en-05-competitor-card.png', caption: 'Competitor card' },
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
          pt: { xs: 7, md: 12 },
          pb: { xs: 7, md: 11 },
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
              sx={{ maxWidth: 640, fontWeight: 400, fontSize: { xs: '1.1rem', md: '1.35rem' } }}
            >
              Offline sports-event timing — orienteering &amp; ski racing, on your iPhone &amp; iPad.
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              alignItems="center"
              sx={{ pt: 2 }}
            >
              <AppStoreBadge />
              <Button
                variant="contained"
                size="large"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ px: 3, py: 1.5, fontSize: '1rem' }}
              >
                OpenEventor for web on GitHub
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Screenshots strip */}
      <Box component="section" sx={{ py: { xs: 4, md: 6 }, bgcolor: '#fafafa' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 2, md: 3 },
              overflowX: 'auto',
              pb: 2,
              px: 0.5,
              scrollSnapType: 'x mandatory',
              '&::-webkit-scrollbar': { height: 8 },
              '&::-webkit-scrollbar-thumb': {
                bgcolor: 'rgba(0,0,0,0.18)',
                borderRadius: 4,
              },
            }}
          >
            {SCREENSHOTS.map((shot) => (
              <Stack
                key={shot.src}
                spacing={1.25}
                alignItems="center"
                sx={{ scrollSnapAlign: 'center', flexShrink: 0 }}
              >
                <Box
                  component="img"
                  src={shot.src}
                  alt={shot.caption}
                  loading="lazy"
                  sx={{
                    width: { xs: 220, md: 260 },
                    height: 'auto',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.10)',
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  {shot.caption}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Container>
      </Box>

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
