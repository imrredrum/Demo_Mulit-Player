'use client'

import { CHANNELS_KEY } from '@/config'
import { getUniqueChannels, validateTwitchChannel } from '@/utils/helper'
import { Button, FormHelperText, Stack, TextField } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

const InputFields: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null)
  const [error, setError] = useState<string>('')
  const { push } = useRouter()

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(formRef.current!)
    const channels = [
      formData.get('Twitch Channel 1')?.toString().trim(),
      formData.get('Twitch Channel 2')?.toString().trim(),
      formData.get('Twitch Channel 3')?.toString().trim(),
      formData.get('Twitch Channel 4')?.toString().trim(),
    ].filter(Boolean) as string[]

    const validChannels = channels.filter(
      channel => validateTwitchChannel(channel) !== null,
    )

    const uniqueChannels = getUniqueChannels(validChannels)

    if (uniqueChannels.length === 0) {
      setError('Please enter at least one valid Twitch channel.')
      return
    }

    setError('')
    const searchParams = new URLSearchParams()
    searchParams.set(CHANNELS_KEY, uniqueChannels.join(','))
    push(`/watch?${searchParams.toString()}`, { scroll: true })
  }

  return (
    <Stack
      spacing={2}
      component='form'
      ref={formRef}
      onSubmit={handleSubmit}
      sx={{ alignItems: 'flex-start' }}
    >
      <FormHelperText>
        Enter up to 4 Twitch channel names or URLs below to watch multiple
        streams simultaneously.
      </FormHelperText>
      <TextField
        label='Twitch Channel 1'
        name='Twitch Channel 1'
        variant='outlined'
        fullWidth
      />
      <TextField
        label='Twitch Channel 2'
        name='Twitch Channel 2'
        variant='outlined'
        fullWidth
      />
      <TextField
        label='Twitch Channel 3'
        name='Twitch Channel 3'
        variant='outlined'
        fullWidth
      />
      <TextField
        label='Twitch Channel 4'
        name='Twitch Channel 4'
        variant='outlined'
        fullWidth
      />
      <FormHelperText error={!!error}>{error}</FormHelperText>
      <Button type='submit' variant='contained' color='primary'>
        Submit
      </Button>
    </Stack>
  )
}

export default InputFields
