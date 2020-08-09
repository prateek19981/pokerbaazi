import React from 'react'
import { StubPage } from '../components'

const headerTitle = ''

const screenTitle = 'Welcome to PokerBaazi'

const headerLinks = []

const screenLinks = [
  { title: 'Go to Lobby', name: 'LobbyStack' },
  { title: 'Go to Register', name: 'GuestRegister' },
  { title: 'Go to Register via Code', name: 'GuestRegisterCode' },
  { title: 'Go to Login', name: 'GuestLogin' },
  { title: 'Go Back to Start', name: 'Start' },
]

export const GuestWelcomeScreen: React.FunctionComponent = (props) => {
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
