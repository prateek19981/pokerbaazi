import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Add Cash'

const screenTitle = 'Add Cash'

const headerLinks = {
  'ContactUs': 'question',
}

const screenLinks = {
  'LobbyStack': 'Go Back to Lobby',
}

export const CashierAddCashScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      barStyle={'light-content'}
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
