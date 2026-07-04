import { Box } from '@mui/material'
import logo from '../assets/logo.svg'

interface LogoBadgeProps {
  /** Diameter of the badge in pixels. */
  size?: number
}

/**
 * The OpenEventor mark (a white glyph) sits inside a rounded brand-color
 * badge, mimicking the app icon.
 */
export default function LogoBadge({ size = 40 }: LogoBadgeProps) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: `${Math.round(size * 0.24)}px`,
        bgcolor: 'primary.main',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 14px rgba(216, 112, 0, 0.28)',
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="OpenEventor logo"
        sx={{ width: '68%', height: '68%' }}
      />
    </Box>
  )
}
