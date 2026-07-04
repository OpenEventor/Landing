import { Box, Typography, Chip } from '@mui/material'

/**
 * An App Store-style badge rendered in a visibly disabled "coming soon"
 * state — the app isn't live yet, so this is not a working link.
 */
export default function AppStoreBadge() {
  return (
    <Box
      role="button"
      aria-disabled="true"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        px: 2,
        py: 1.25,
        borderRadius: 2,
        bgcolor: '#1a1a1a',
        color: '#ffffff',
        opacity: 0.55,
        cursor: 'not-allowed',
        userSelect: 'none',
        position: 'relative',
        minWidth: 210,
      }}
    >
      {/* Apple logo */}
      <Box component="svg" viewBox="0 0 384 512" sx={{ width: 26, height: 26, fill: '#ffffff' }}>
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </Box>

      <Box>
        <Typography sx={{ fontSize: 11, lineHeight: 1.1, opacity: 0.85 }}>
          Download on the
        </Typography>
        <Typography sx={{ fontSize: 20, fontWeight: 600, lineHeight: 1.15 }}>
          App Store
        </Typography>
      </Box>

      <Chip
        label="Coming soon"
        size="small"
        sx={{
          position: 'absolute',
          top: -12,
          right: -8,
          height: 22,
          fontSize: 11,
          fontWeight: 700,
          color: '#fff',
          bgcolor: 'primary.main',
          opacity: 1,
        }}
      />
    </Box>
  )
}
