'use client'

import type { Channel } from '@/domain/channel/schema'
import { removeChannel } from '@/domain/channel/store'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { Box, Fab } from '@mui/material'
import { memo } from 'react'

interface PlayerProps {
  channel: Channel
}

const Player: React.FC<PlayerProps> = memo(({ channel }) => {
  const handleClose = () => {
    removeChannel(channel)
  }

  return (
    <Box sx={{ width: 1 / 1, height: 'stretch', position: 'relative' }}>
      <Box
        id={`twitch-player-${channel}`}
        // @ts-expect-error: Twitch's custom element is not recognized by TypeScript
        component='twitch-video'
        controls
        src={`https://www.twitch.tv/${channel}`}
        sx={{
          width: 1 / 1,
          height: 1 / 1,
        }}
      />
      {/* <Box
        component='iframe'
        src={`https://player.twitch.tv/?channel=${channel}&parent=${location.hostname}&muted=true`}
        allowFullScreen
        sandbox='allow-scripts allow-same-origin allow-popups'
        loading='lazy'
        sx={{
          width: 1 / 1,
          height: 'stretch',
          border: 'none',
        }}
      /> */}
      <Fab
        color='error'
        onClick={handleClose}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          zIndex: 1,
          width: 24,
          height: 24,
          minHeight: 'unset',
          fontSize: 16,
          borderRadius: 2,
          opacity: 0.3,
          transition: theme =>
            theme.transitions.create('opacity', {
              duration: theme.transitions.duration.short,
            }),
          '&:hover': {
            opacity: 1,
          },
        }}
      >
        <CloseRoundedIcon fontSize='inherit' />
      </Fab>
    </Box>
  )
})

Player.displayName = 'Player'

export default Player
