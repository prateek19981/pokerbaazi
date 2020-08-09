import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Cash Games'

const screenTitle = 'Cash Games'

const headerLinks = [
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Open Filters Modal', name: 'FilterModal' },
  { title: 'Open Item Modal', name: 'ItemModal' },
  { title: 'Go to Lobby', name: 'LobbyStack' },
]

export const CashGamesListScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
