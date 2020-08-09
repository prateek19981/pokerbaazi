import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Tournament Details'

const screenTitle = 'Tournament Details'

const headerLinks = [
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
  { title: 'Go to Lobby', name: 'LobbyStack' },
]

export const TourneysListItemModal: React.FunctionComponent = (props) => {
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
