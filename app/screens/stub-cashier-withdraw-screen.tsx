import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Withdraw'

const screenTitle = 'Withdraw'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Go Back to Lobby', name: 'LobbyStack' },
]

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
