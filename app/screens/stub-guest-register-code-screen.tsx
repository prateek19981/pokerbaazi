import React from 'react'
import { StubPage } from '../components'

const headerTitle = ''

const screenTitle = 'Register Code'

const headerLinks = []

const screenLinks = [
  { title: 'Go Back to Lobby', name: 'LobbyStack' },
  { title: 'Go Back', name: 'GuestWelcome' },
]

export const GuestRegisterCodeScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
