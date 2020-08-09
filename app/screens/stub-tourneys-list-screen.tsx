import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Tournament Details'

const screenTitle = 'Tournament Details'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
  { title: 'Go to Lobby', name: 'LobbyStack' },
]

export const TourneysListScreen: React.FunctionComponent = (props) => {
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
