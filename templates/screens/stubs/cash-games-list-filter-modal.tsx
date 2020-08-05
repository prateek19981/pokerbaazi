import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Filters'

const screenTitle = 'Cash Games Filters'

const headerLinks = {
  // 'AddCash': 'wallet',
  // 'ContactUs': 'question',
}

const screenLinks = {
  // 'AddCash': 'Go to Add Cash',
  // 'Withdraw': 'Go to Withdraw',
  // 'VerifyAccount': 'Go to Verify Account',
  // 'MyTransactions': 'Go to My Transactions',
}

export const CashGamesListFilterModal: React.FunctionComponent = (props) => {
  return (
    <StubPage
      modal={false}
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
