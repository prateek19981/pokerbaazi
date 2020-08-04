import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Cash Game Details'

const screenTitle = 'Cash Game Details'

const headerLinks = {
  'ContactUs': 'question',
}

const screenLinks = {
  'TourneysSatellitesScreen': 'Open Satellites',
  'LobbyStack': 'Go to Lobby',
}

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
