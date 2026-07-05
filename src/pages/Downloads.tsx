import type { ReactNode } from 'react'
import { Box, Container, Typography, Stack, Button, Chip, Paper } from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AppStoreBadge from '../components/AppStoreBadge'

const GITHUB_URL = 'https://github.com/OpenEventor/OpenEventor'

function DownloadCard({
  title,
  desc,
  action,
}: {
  title: string
  desc: string
  action: ReactNode
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2.5, md: 3.5 },
        borderRadius: 3,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2.5,
      }}
    >
      <Box>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          {desc}
        </Typography>
      </Box>
      <Box sx={{ flexShrink: 0 }}>{action}</Box>
    </Paper>
  )
}

export default function Downloads() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="md">
          <Typography variant="h3" textAlign="center" sx={{ mb: 1.5 }}>
            Downloads
          </Typography>
          <Typography
            color="text.secondary"
            textAlign="center"
            sx={{ mb: { xs: 5, md: 7 }, maxWidth: 620, mx: 'auto' }}
          >
            OpenEventor is free. Get the app for your platform, or the open-source web version.
            More tools, plugins and the demo database will land here over time.
          </Typography>

          <Stack spacing={2.5}>
            <DownloadCard
              title="iPhone & iPad"
              desc="Native iOS app for iOS 17 and later. Free."
              action={<AppStoreBadge />}
            />
            <DownloadCard
              title="Web — open source"
              desc="Self-host the web version, or browse and build from the source."
              action={
                <Button
                  variant="contained"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ px: 3, py: 1.25 }}
                >
                  View on GitHub
                </Button>
              }
            />
            <DownloadCard
              title="macOS"
              desc="Native Mac app with direct USB support for electronic-punch stations."
              action={<Chip label="Coming soon" color="primary" sx={{ fontWeight: 600 }} />}
            />
            <DownloadCard
              title="Demo database"
              desc="A ready-made sample event (SQLite .db) to open in the app or the web version."
              action={
                <Button
                  variant="contained"
                  href="/openeventor-demo.db"
                  download="openeventor-demo.db"
                  sx={{ px: 3, py: 1.25 }}
                >
                  Download .db
                </Button>
              }
            />
            <DownloadCard
              title="Prebuilt releases"
              desc="Compiled binaries and release notes, published on GitHub Releases."
              action={
                <Button
                  variant="outlined"
                  href={`${GITHUB_URL}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ px: 3, py: 1.25 }}
                >
                  GitHub Releases
                </Button>
              }
            />
          </Stack>
        </Container>
      </Box>

      <Box sx={{ flexGrow: 1 }} />
      <Footer />
    </Box>
  )
}
