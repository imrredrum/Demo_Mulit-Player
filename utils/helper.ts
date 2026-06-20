const validateTwitchChannel = (input: string): string | null => {
  const trimmedInput = input.trim()

  if (trimmedInput === '') return null

  // Check if input is a URL and extract the channel name
  const urlPattern = /^(https?:\/\/)?(www\.)?twitch\.tv\/([a-zA-Z0-9_]+)\/?$/i
  const match = trimmedInput.match(urlPattern)

  if (match) {
    return match[3] // Return the extracted channel name
  }

  // If it's not a URL, assume it's a channel name and validate it
  const channelNamePattern = /^[a-zA-Z0-9_]+$/
  if (channelNamePattern.test(trimmedInput)) {
    return trimmedInput // Return the valid channel name
  }

  return null // Invalid input
}

const getUniqueChannels = (channels: string[]): string[] => {
  return Array.from(new Set(channels))
}

export { validateTwitchChannel, getUniqueChannels }
