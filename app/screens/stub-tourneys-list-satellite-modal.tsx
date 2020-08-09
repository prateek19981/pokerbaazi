import React from 'react'
import { StubPage } from '../components'

const headerTitle = 'Rewards'

const screenTitle = 'Lobby Rewards'

const headerLinks = [
  { icon: 'wallet', name: 'CashierAddCash' },
  { icon: 'question', name: 'ContactUs' },
]

const screenLinks = []

export const TourneysListSatelliteModal: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerShown={true}
      modal={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
