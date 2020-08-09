import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Filters'

const screenTitle = 'Cash Games Filters'

const headerLinks = []

const screenLinks = [
  // { title: 'Go to Add Cash', name: 'AddCash' },
  // { title: 'Go to Withdraw', name: 'Withdraw' },
  // { title: 'Go to Verify Account', name: 'VerifyAccount' },
  // { title: 'Go to My Transactions', name: 'MyTransactions' },
]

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
