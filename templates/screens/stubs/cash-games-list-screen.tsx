import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Cash Games'

const screenTitle = 'Cash Games'

const headerLinks = {
  'ContactUs': 'question',
}

const screenLinks = {
  'FilterModal': 'Open Filters Modal',
  'ItemModal': 'Open Item Modal',
  'LobbyStack': 'Go to Lobby',
}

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
