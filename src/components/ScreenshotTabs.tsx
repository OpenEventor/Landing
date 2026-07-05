import { useState } from 'react'
import { Box, Container, Stack, Typography, Chip, Button } from '@mui/material'

const GITHUB_URL = 'https://github.com/OpenEventor/OpenEventor'

type Platform = 'iphone' | 'ipad' | 'web'

interface Shot {
  src: string
  caption: string
}

const SHOTS: Record<Platform, Shot[]> = {
  iphone: [
    { src: '/screenshots/iphone-hub.png', caption: 'Event hub' },
    { src: '/screenshots/iphone-competitors.png', caption: 'Competitor list' },
    { src: '/screenshots/iphone-card.png', caption: 'Competitor card' },
    { src: '/screenshots/iphone-monitor.png', caption: 'Live punch monitor' },
    { src: '/screenshots/iphone-problems.png', caption: 'Issue resolver' },
    { src: '/screenshots/iphone-protocols.png', caption: 'Protocol generator' },
  ],
  ipad: [
    { src: '/screenshots/ipad-hub.png', caption: 'Sidebar + detail' },
    { src: '/screenshots/ipad-competitors.png', caption: 'Competitor list' },
    { src: '/screenshots/ipad-monitor.png', caption: 'Live punch monitor' },
    { src: '/screenshots/ipad-problems.png', caption: 'Issue resolver' },
    { src: '/screenshots/ipad-protocols.png', caption: 'Protocol generator' },
  ],
  web: [],
}

const TABS: { key: Platform; label: string }[] = [
  { key: 'iphone', label: 'iPhone' },
  { key: 'ipad', label: 'iPad' },
  { key: 'web', label: 'Web' },
]

const IMG_WIDTH: Record<Platform, { xs: number; md: number }> = {
  iphone: { xs: 208, md: 248 },
  ipad: { xs: 300, md: 380 },
  web: { xs: 320, md: 560 },
}

export default function ScreenshotTabs() {
  const [tab, setTab] = useState<Platform>('iphone')
  const shots = SHOTS[tab]
  const width = IMG_WIDTH[tab]

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 }, bgcolor: '#fafafa' }}>
      <Container maxWidth="lg">
        <Stack
          direction="row"
          spacing={1.5}
          justifyContent="center"
          sx={{ mb: { xs: 3.5, md: 4.5 } }}
        >
          {TABS.map((t) => {
            const selected = tab === t.key
            return (
              <Chip
                key={t.key}
                label={t.label}
                onClick={() => setTab(t.key)}
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                sx={{
                  px: 1.75,
                  height: 40,
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  borderRadius: 999,
                }}
              />
            )
          })}
        </Stack>

        {shots.length > 0 ? (
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 2, md: 3 },
              overflowX: 'auto',
              pb: 2,
              px: 0.5,
              scrollSnapType: 'x mandatory',
              '&::-webkit-scrollbar': { height: 8 },
              '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(0,0,0,0.18)', borderRadius: 4 },
            }}
          >
            {shots.map((s) => (
              <Stack
                key={s.src}
                spacing={1.25}
                alignItems="center"
                sx={{ scrollSnapAlign: 'center', flexShrink: 0 }}
              >
                <Box
                  component="img"
                  src={s.src}
                  alt={s.caption}
                  loading="lazy"
                  sx={{
                    width: width,
                    height: 'auto',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.10)',
                    bgcolor: '#fff',
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  {s.caption}
                </Typography>
              </Stack>
            ))}
          </Box>
        ) : (
          <Stack spacing={2} alignItems="center" sx={{ py: { xs: 5, md: 7 }, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              Web version screenshots coming soon
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 440 }}>
              OpenEventor for web is open source. Explore or self-host it from GitHub.
            </Typography>
            <Button
              variant="outlined"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              component="a"
            >
              View web version on GitHub
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  )
}
