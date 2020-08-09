import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'More'

const screenTitle = 'Lobby More'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = []

export const LobbyMoreScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
