import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Cash Game Details'

const screenTitle = 'Cash Game Details'

const headerLinks = [
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
  { title: 'Go to Lobby', name: 'LobbyStack' },
]

export const CashGamesListItemModal: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerShown={true}
      modal={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
