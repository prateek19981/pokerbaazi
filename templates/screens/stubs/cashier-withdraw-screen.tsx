import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Withdraw'

const screenTitle = 'Withdraw'

const headerLinks = {
  'CashierAddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {
  'LobbyStack': 'Go Back to Lobby',
}

export const CashierWithdrawScreen: React.FunctionComponent = (props) => {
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
