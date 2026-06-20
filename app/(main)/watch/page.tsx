'use client'

import AddChannel from '@/components/AddChannel'
import Player from '@/components/Player'
import { useChannelStore } from '@/domain/channel/store'
import { Box } from '@mui/material'

const WatchPage: React.FC = () => {
  const channels = useChannelStore(s => s.channels)

  return (
    channels.length && (
      <Box
        component='main'
        sx={{
          width: 1 / 1,
          height: '100dvh',
          position: 'relative',
        }}
      >
        {channels.map((channel, index) => (
          <Box
            key={channel}
            sx={{
              position: 'absolute',
              top: `${Math.floor(index / 2) * 50}%`,
              left: `${(index % 2) * 50}%`,
              width: 1 / (channels.length < 2 ? 1 : 2),
              height: 1 / (channels.length > 2 ? 2 : 1),
            }}
          >
            <Player channel={channel} />
          </Box>
        ))}
        {channels.length < 4 && <AddChannel />}
      </Box>
    )
  )
}

export default WatchPage
