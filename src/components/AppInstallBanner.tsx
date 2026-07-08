import { useState } from 'react'
import { Box, Typography, Button } from '@mui/material'
import { APP_STORE_URL } from '../appStore'
import LogoBadge from './LogoBadge'

const DISMISS_KEY = 'oe_appbanner_dismissed'

/**
 * True on iPhone / iPad. iPadOS 13+ reports a desktop-Mac UA, so we also treat a
 * touch-capable "MacIntel" as iPad.
 */
function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  const iOSDevice = /iPhone|iPad|iPod/.test(ua)
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  return iOSDevice || iPadOS
}

/**
 * A dismissible "get the app" bar shown at the very top of the page on iOS.
 *
 * We render our own bar rather than Apple's native Smart App Banner (a
 * `<meta name="apple-itunes-app">` tag) because the native banner only appears
 * in Safari — it's invisible inside the Telegram / VK / Reddit in-app browsers
 * where a lot of launch traffic lands. This works everywhere on iOS.
 */
export default function AppInstallBanner() {
  const [visible, setVisible] = useState(() => {
    if (!isIOS()) return false
    try {
      return localStorage.getItem(DISMISS_KEY) !== '1'
    } catch {
      return true
    }
  })

  if (!visible) return null

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1')
    } catch {
      /* private mode / storage blocked — just hide for this view */
    }
    setVisible(false)
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.25,
        px: 1.25,
        py: 1,
        bgcolor: '#f4f4f5',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box
        component="button"
        onClick={dismiss}
        aria-label="Dismiss"
        sx={{
          border: 0,
          background: 'transparent',
          p: 0.5,
          m: 0,
          cursor: 'pointer',
          color: 'text.secondary',
          display: 'flex',
          flexShrink: 0,
        }}
      >
        <Box component="svg" viewBox="0 0 24 24" sx={{ width: 18, height: 18, fill: 'currentColor' }}>
          <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
        </Box>
      </Box>

      <LogoBadge size={40} />

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2 }} noWrap>
          OpenEventor
        </Typography>
        <Typography sx={{ fontSize: 12, color: 'text.secondary', lineHeight: 1.2 }} noWrap>
          Offline event timing — free on the App Store
        </Typography>
      </Box>

      <Button
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        variant="contained"
        size="small"
        sx={{ flexShrink: 0, borderRadius: 999, px: 2, fontWeight: 700 }}
      >
        View
      </Button>
    </Box>
  )
}
