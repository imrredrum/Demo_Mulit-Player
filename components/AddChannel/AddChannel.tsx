'use client'

import { addChannel, useChannelStore } from '@/domain/channel/store'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { Box, Fab, TextField } from '@mui/material'
import { useRef, useState } from 'react'

const AddChannel: React.FC = () => {
  const channels = useChannelStore(s => s.channels)
  const [open, setOpen] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const [error, setError] = useState<string | null>(null)

  const handleOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    formRef.current?.reset()
    setError(null)
    setOpen(false)
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(formRef.current!)
    const channel = formData.get('twitch-channel')?.toString().trim()
    if (!channel) {
      setError('Channel name is required.')
      return
    }
    if (channels.length >= 4) {
      setError('You can only add up to 4 channels.')
      return
    }
    if (channels.includes(channel)) {
      setError('This channel is already added.')
      return
    }
    addChannel(channel)
    handleClose()
  }

  return (
    <Box
      sx={{
        position: 'fixed',
        display: 'flex',
        flexDirection: 'row',
        gap: 1.5,
        bottom: 16,
        right: 16,
        zIndex: 1,
      }}
    >
      <Fab
        color='primary'
        variant='extended'
        onClick={handleOpen}
        sx={{
          whiteSpace: 'nowrap',
          height: 40,
          ...(open && { display: 'none' }),
        }}
      >
        <AddRoundedIcon fontSize='small' />
        Add Channel
      </Fab>
      <Box
        component='form'
        ref={formRef}
        onSubmit={handleSubmit}
        onReset={handleClose}
        sx={{ display: open ? 'contents' : 'none' }}
      >
        <TextField
          size='small'
          label='Twitch Channel'
          name='twitch-channel'
          variant='outlined'
          error={!!error}
          helperText={error}
          slotProps={{
            input: {
              sx: {
                bgcolor: 'background.paper',
              },
            },
            formHelperText: {
              sx: {
                position: 'absolute',
                marginTop: 0,
                marginBottom: 3,
                top: -3,
                transform: 'translateY(-100%)',
              },
            },
          }}
        />
        <Fab size='small' type='submit' color='secondary'>
          <AddRoundedIcon fontSize='small' />
        </Fab>
        <Fab size='small' type='reset' color='error'>
          <CloseRoundedIcon fontSize='small' />
        </Fab>
      </Box>
    </Box>
  )
}

export default AddChannel
