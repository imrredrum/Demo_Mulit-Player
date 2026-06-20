import { create } from 'zustand'
import type { Channel } from './schema'

export type ChannelStore = {
  channels: Channel[]
}

export const useChannelStore = create<ChannelStore>(() => ({
  channels: [],
}))

export const setChannels = (channels: Channel[]) => {
  useChannelStore.setState({ channels })
}

export const addChannel = (channel: Channel) => {
  useChannelStore.setState(state => ({
    channels: [...state.channels, channel],
  }))
}

export const removeChannel = (channel: Channel) => {
  useChannelStore.setState(state => ({
    channels: state.channels.filter(c => c !== channel),
  }))
}
