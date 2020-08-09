import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Cashier'

const screenTitle = 'Lobby Cashier'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = [
  { title: 'Go to Add Cash', name: 'CashierAddCash' },
  { title: 'Go to Withdraw', name: 'CashierWithdraw' },
  { title: 'Go to Verify Account', name: 'CashierVerification' },
  { title: 'Go to My Transactions', name: 'CashierTransactions' },
]

export const LobbyCashierScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
