'use client'

import ChannelStoreInitializer from '@/components/ChannelStoreInitializer'
import { Suspense } from 'react'

import 'twitch-video-element'

const WatchLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChannelStoreInitializer />
      {children}
    </Suspense>
  )
}

export default WatchLayout
