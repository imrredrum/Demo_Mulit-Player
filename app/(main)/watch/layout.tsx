'use client'

import { CHANNELS_KEY } from '@/config'
import { setChannels, useChannelStore } from '@/domain/channel/store'
import { getUniqueChannels, validateTwitchChannel } from '@/utils/helper'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect } from 'react'

import 'twitch-video-element'

const ChannelStoreInitializer: React.FC = () => {
  const channelsParam = useSearchParams().get(CHANNELS_KEY)
  const { replace, push } = useRouter()
  const channels = useChannelStore(s => s.channels)

  useEffect(() => {
    if (!channelsParam) return replace('/')
    const channels = getUniqueChannels(
      channelsParam!.split(',').filter(validateTwitchChannel),
    )
    setChannels(channels)
    if (!channels.length) return replace('/')
  }, [channelsParam, replace])

  useEffect(() => {
    if (!channels.length) return
    const channelsParam = getUniqueChannels(channels).join(',')
    const searchParams = new URLSearchParams(window.location.search)
    searchParams.set(CHANNELS_KEY, channelsParam)
    push(`/watch?${searchParams.toString()}`, { scroll: false })
  }, [channels, push])

  return null
}

const WatchLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChannelStoreInitializer />
      {children}
    </Suspense>
  )
}

export default WatchLayout
