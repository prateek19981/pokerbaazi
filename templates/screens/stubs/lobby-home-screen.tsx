import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = ''

const screenTitle = 'Lobby Home'

const headerLinks = {
  'AddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {
  'CashGames': 'Go to Cash Games',
  'Tournaments': 'Go to Tournaments',
}

export const LobbyHomeScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
