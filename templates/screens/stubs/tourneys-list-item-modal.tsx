import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Tournament Details'

const screenTitle = 'Tournament Details'

const headerLinks = {
  'ContactUs': 'question',
}

const screenLinks = {
  'TourneysSatellitesScreen': 'Open Satellites',
  'LobbyStack': 'Go to Lobby',
}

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
