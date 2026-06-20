import InputFields from '@/components/InputFields'
import { Box, Container, Stack, Typography } from '@mui/material'

const RootPage: React.FC = () => (
  <Container>
    <Box
      sx={{
        width: '100%',
        height: '100dvh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Stack spacing={4}>
        <Typography variant='h4' component='h1'>
          Multi Twitch Stream Player
        </Typography>
        <Typography variant='body1'>
          A demo application showcasing a multi Twitch stream player built with
          Next.js and Material-UI.
        </Typography>
        <InputFields />
      </Stack>
    </Box>
  </Container>
)

export default RootPage
