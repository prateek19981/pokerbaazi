import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = ''

const screenTitle = 'Register'

const headerLinks = {}

const screenLinks = {
  'LobbyStack': 'Go to Lobby',
  'GuestWelcome': 'Go Back',
}

export const GuestRegisterScreen: React.FunctionComponent = (props) => {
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
