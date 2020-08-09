import React from 'react'
import { StubPage } from '../components'

const headerTitle = ''

const screenTitle = 'Lobby Home'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Go to Cash Games', name: 'CashGames' },
  { title: 'Go to Tournaments', name: 'Tournaments' },
]

export const LobbyHomeScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
