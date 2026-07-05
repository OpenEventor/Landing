import { useState } from 'react'
import { Box, Container, Stack, Typography, Chip, Button, IconButton } from '@mui/material'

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
    { src: '/screenshots/iphone-manual.png', caption: 'Manual finish capture' },
    { src: '/screenshots/iphone-problems.png', caption: 'Issue resolver' },
    { src: '/screenshots/iphone-protocols.png', caption: 'Protocol generator' },
    { src: '/screenshots/iphone-protocol-preview.png', caption: 'Protocol preview (PDF)' },
    { src: '/screenshots/iphone-timing.png', caption: 'Timing system setup' },
    { src: '/screenshots/iphone-settings.png', caption: 'Settings' },
  ],
  ipad: [
    { src: '/screenshots/ipad-hub.png', caption: 'Sidebar + detail' },
    { src: '/screenshots/ipad-competitors.png', caption: 'Competitor list' },
    { src: '/screenshots/ipad-monitor.png', caption: 'Live punch monitor' },
    { src: '/screenshots/ipad-manual.png', caption: 'Manual finish capture' },
    { src: '/screenshots/ipad-problems.png', caption: 'Issue resolver' },
    { src: '/screenshots/ipad-protocols.png', caption: 'Protocol generator' },
    { src: '/screenshots/ipad-timing.png', caption: 'Timing system setup' },
    { src: '/screenshots/ipad-settings.png', caption: 'Settings' },
  ],
  web: [
    { src: '/screenshots/web-events.png', caption: 'Events' },
    { src: '/screenshots/web-competitors.png', caption: 'Competitor list' },
    { src: '/screenshots/web-card.png', caption: 'Competitor card' },
    { src: '/screenshots/web-monitor.png', caption: 'Split monitor' },
    { src: '/screenshots/web-protocols.png', caption: 'Results protocol' },
  ],
}

const TABS: { key: Platform; label: string }[] = [
  { key: 'iphone', label: 'iPhone' },
  { key: 'ipad', label: 'iPad' },
  { key: 'web', label: 'Web' },
]

const SIZES: Record<Platform, { center: { xs: number; md: number }; side: { xs: number; md: number } }> = {
  iphone: { center: { xs: 198, md: 244 }, side: { xs: 116, md: 150 } },
  ipad: { center: { xs: 280, md: 404 }, side: { xs: 150, md: 224 } },
  web: { center: { xs: 320, md: 560 }, side: { xs: 180, md: 300 } },
}

// Corner rounding per platform. iPad UI reaches close to the corners, so a big
// radius clips the interface — keep it small there; iPhone shots tolerate rounder.
const RADIUS: Record<Platform, number> = {
  iphone: 3,
  ipad: 0.75,
  web: 1.25,
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <Box component="svg" viewBox="0 0 24 24" sx={{ width: 26, height: 26, fill: 'currentColor' }}>
      <path
        d={
          dir === 'left'
            ? 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z'
            : 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z'
        }
      />
    </Box>
  )
}

const arrowSx = (side: 'left' | 'right') => ({
  position: 'absolute' as const,
  top: '50%',
  [side]: { xs: -6, md: 4 },
  transform: 'translateY(-50%)',
  bgcolor: 'rgba(255,255,255,0.92)',
  color: 'text.primary',
  boxShadow: '0 4px 16px rgba(0,0,0,0.16)',
  zIndex: 2,
  '&:hover': { bgcolor: '#fff' },
})

export default function ScreenshotTabs() {
  const [tab, setTab] = useState<Platform>('iphone')
  const [index, setIndex] = useState(0)

  const shots = SHOTS[tab]
  const size = SIZES[tab]
  const radius = RADIUS[tab]
  const n = shots.length

  const go = (delta: number) => setIndex((i) => (i + delta + n) % n)
  const selectTab = (p: Platform) => {
    setTab(p)
    setIndex(0)
  }

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 }, bgcolor: '#fafafa' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" textAlign="center" sx={{ mb: { xs: 3, md: 4 } }}>
          Screenshots
        </Typography>

        <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mb: { xs: 3.5, md: 4.5 } }}>
          {TABS.map((t) => {
            const selected = tab === t.key
            return (
              <Chip
                key={t.key}
                label={t.label}
                onClick={() => selectTab(t.key)}
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                sx={{ px: 1.75, height: 40, fontSize: '0.95rem', fontWeight: 600, borderRadius: 999 }}
              />
            )
          })}
        </Stack>

        {n > 0 ? (
          <Box sx={{ maxWidth: 780, mx: 'auto' }}>
            {/* Coverflow: center sharp, neighbours blurred + dimmed, arrows to cycle */}
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 1, md: 2.5 },
                overflow: 'hidden',
                py: 2,
              }}
            >
              {[-1, 0, 1].map((off) => {
                const shot = shots[(index + off + n) % n]
                const center = off === 0
                return (
                  <Box
                    component="img"
                    key={off}
                    src={shot.src}
                    alt={center ? shot.caption : ''}
                    loading="lazy"
                    onClick={() => (center ? undefined : go(off))}
                    sx={{
                      width: center ? size.center : size.side,
                      height: 'auto',
                      flexShrink: 0,
                      borderRadius: radius,
                      bgcolor: '#fff',
                      border: '1px solid',
                      borderColor: 'divider',
                      cursor: center ? 'default' : 'pointer',
                      filter: center ? 'none' : 'blur(2px)',
                      opacity: center ? 1 : 0.5,
                      transform: center ? 'none' : 'scale(0.94)',
                      boxShadow: center ? '0 18px 48px rgba(0,0,0,0.18)' : 'none',
                      transition: 'opacity .3s ease, filter .3s ease, transform .3s ease',
                    }}
                  />
                )
              })}

              <IconButton aria-label="Previous screenshot" onClick={() => go(-1)} sx={arrowSx('left')}>
                <Chevron dir="left" />
              </IconButton>
              <IconButton aria-label="Next screenshot" onClick={() => go(1)} sx={arrowSx('right')}>
                <Chevron dir="right" />
              </IconButton>
            </Box>

            <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mt: 1.5, fontWeight: 500 }}>
              {shots[index].caption}
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2} alignItems="center" sx={{ py: { xs: 5, md: 7 }, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              Web version screenshots coming soon
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 440 }}>
              OpenEventor for web is open source. Explore or self-host it from GitHub.
            </Typography>
            <Button variant="outlined" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              View web version on GitHub
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  )
}
