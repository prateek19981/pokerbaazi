import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Verification'

const screenTitle = 'Verification'

const headerLinks = {
  'CashierAddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {
  'LobbyStack': 'Go Back to Lobby',
}

export const CashierVerificationScreen: React.FunctionComponent = (props) => {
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
