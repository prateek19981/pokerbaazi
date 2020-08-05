import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Cashier'

const screenTitle = 'Lobby Cashier'

const headerLinks = {
  'AddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {
  'CashierAddCash': 'Go to Add Cash',
  'CashierWithdraw': 'Go to Withdraw',
  'CashierVerification': 'Go to Verify Account',
  'CashierTransactions': 'Go to My Transactions',
}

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
