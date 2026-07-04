import type { ReactNode } from 'react'
import { Box, Container, Typography, Link, Divider, Stack } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const EFFECTIVE_DATE = 'July 4, 2026'
const CONTACT_EMAIL = 'support@openeventor.com'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Stack spacing={2}>{children}</Stack>
    </Box>
  )
}

export default function Privacy() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 }, flexGrow: 1 }}>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' } }} gutterBottom>
          Privacy Policy
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Effective date: {EFFECTIVE_DATE}
        </Typography>

        <Divider sx={{ mt: 3 }} />

        <Box sx={{ mt: 4 }}>
          <Typography variant="body1" sx={{ fontSize: '1.05rem' }}>
            OpenEventor is a sports-event timing app for orienteering and ski racing. It is
            designed to run <strong>fully offline</strong> and it is built around a simple
            principle: your data belongs to you and stays on your device. OpenEventor does{' '}
            <strong>not collect, transmit, sell, or share any personal data</strong>. We have no
            servers that receive your information, no user accounts, and no way to see what you do
            in the app.
          </Typography>
        </Box>

        <Section title="Summary">
          <Box component="ul" sx={{ pl: 3, m: 0, '& li': { mb: 1 } }}>
            <li>We collect no personal data.</li>
            <li>All event and competitor data stays on your device.</li>
            <li>No analytics, no tracking, no advertising.</li>
            <li>No user accounts and no sign-in.</li>
            <li>No third-party SDKs sharing your data.</li>
            <li>
              The only network activity is receiving timing punches from timing hardware on your
              local network — nothing is sent to us or to any external server.
            </li>
          </Box>
        </Section>

        <Section title="Data the app handles and where it lives">
          <Typography>
            To run an event, you enter and manage information such as event details, courses and
            control points, competitor names and categories, start times, and the punches and
            results produced during a competition. All of this information is stored{' '}
            <strong>locally on your iPhone or iPad</strong>, inside the app&apos;s own storage. It
            is never uploaded to us or to any third party.
          </Typography>
          <Typography>
            OpenEventor does not request access to your contacts, photos, location, microphone, or
            other personal information in order to do its job. Any competitor data in the app is
            information you (the event organizer) choose to enter or import.
          </Typography>
        </Section>

        <Section title="Network use">
          <Typography>
            OpenEventor is built to work without an internet connection. The only network activity
            the app performs is <strong>receiving timing punches from timing hardware over your
            local network</strong> (for example, a timing station or reader on the same Wi-Fi or
            local connection as your device). This data flows{' '}
            <strong>from the timing equipment to your device</strong> and is stored locally.
            OpenEventor does not send your event or competitor data out to the internet, to us, or
            to any external service.
          </Typography>
        </Section>

        <Section title="No analytics, tracking, or advertising">
          <Typography>
            OpenEventor contains <strong>no analytics, no tracking technologies, no advertising,
            and no third-party marketing SDKs</strong>. We do not build profiles about you, we do
            not use cookies or identifiers for tracking, and we do not measure how you use the app.
          </Typography>
        </Section>

        <Section title="You control export and deletion">
          <Typography>
            Because everything lives on your device, you are in full control of your data. You can{' '}
            <strong>export the entire event database</strong> (a single SQLite file) at any time to
            back it up, move it to another device, or share it. You can{' '}
            <strong>delete any event or all of your data</strong> from within the app, and removing
            the app from your device deletes the data it holds. Any file you export and store
            elsewhere (for example, in Files, iCloud Drive, or another location you choose) is then
            managed by you under the terms of whatever service you placed it in.
          </Typography>
        </Section>

        <Section title="Children's privacy">
          <Typography>
            OpenEventor is suitable for all ages (rated 4+). Because the app collects no personal
            data and transmits nothing to us, it does not knowingly gather information from anyone,
            including children. We do not create profiles or accounts for any user.
          </Typography>
        </Section>

        <Section title="Changes to this policy">
          <Typography>
            We may update this Privacy Policy from time to time — for example, to reflect new app
            features or legal requirements. When we do, we will revise the &quot;Effective
            date&quot; at the top of this page and publish the updated policy here. Significant
            changes will be reflected in an updated effective date. Your continued use of the app
            after an update means you accept the revised policy.
          </Typography>
        </Section>

        <Section title="Contact us">
          <Typography>
            If you have any questions about this Privacy Policy or about how OpenEventor handles
            data, please contact us at{' '}
            <Link href={`mailto:${CONTACT_EMAIL}`} underline="hover">
              {CONTACT_EMAIL}
            </Link>
            .
          </Typography>
        </Section>

        <Divider sx={{ mt: 6, mb: 3 }} />
        <Link component={RouterLink} to="/" underline="hover" color="primary">
          ← Back to home
        </Link>
      </Container>

      <Footer />
    </Box>
  )
}
