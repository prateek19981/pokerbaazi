import React from 'react'
import { StubTemplate } from '../components'

export const CashGamesListStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Cash Games'

  const screenTitle = 'Cash Games'

  const headerLinks = [{
    icon: 'header-question',
    name: 'BrowserView',
    params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
  }]

  const screenLinks = [
    { title: 'Open Filters Modal', name: 'FilterModal' },
    { title: 'Open Item Modal', name: 'ItemModal' },
    { title: 'Go to Lobby', name: 'LobbyNavigator' },
  ]

  return (
    <StubTemplate
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashGamesListFilterModalStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Filters'

  const screenTitle = 'Cash Games Filters'

  const headerLinks = []

  const screenLinks = [
    // { title: 'Go to Add Cash', name: 'AddCash' },
    // { title: 'Go to Withdraw', name: 'Withdraw' },
    // { title: 'Go to Verify Account', name: 'VerifyAccount' },
    // { title: 'Go to My Transactions', name: 'MyTransactions' },
  ]
  return (
    <StubTemplate
      modal={false}
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashGamesListItemModalStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Cash Game Details'

  const screenTitle = 'Cash Game Details'

  const headerLinks = [{
    icon: 'header-question',
    name: 'BrowserView',
    params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
  }]

  const screenLinks = [
    { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
    { title: 'Go to Lobby', name: 'LobbyNavigator' },
  ]

  return (
    <StubTemplate
      headerShown={true}
      modal={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashierAddCashStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Add Cash'

  const screenTitle = 'Add Cash'

  const headerLinks = [{
    icon: 'header-question',
    name: 'BrowserView',
    params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
  }]

  const screenLinks = [{ title: 'Go Back to Lobby', name: 'LobbyNavigator' }]

  return (
    <StubTemplate
      barStyle={'light-content'}
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashierVerificationStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Verification'

  const screenTitle = 'Verification'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = [{ title: 'Go Back to Lobby', name: 'LobbyNavigator' }]

  return (
    <StubTemplate
      barStyle={'light-content'}
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashierTransactionsStub: React.FunctionComponent = (props) => {
  const headerTitle = 'My Transactions'
  const screenTitle = 'My Transactions'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = [{ title: 'Go Back to Lobby', name: 'LobbyNavigator' }]

  return (
    <StubTemplate
      barStyle={'light-content'}
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const CashierWithdrawStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Withdraw'

  const screenTitle = 'Withdraw'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = [{ title: 'Go Back to Lobby', name: 'LobbyNavigator' }]

  return (
    <StubTemplate
      barStyle={'light-content'}
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const GuestLoginStub: React.FunctionComponent = (props) => {
  const headerTitle = ''

  const screenTitle = 'Login'

  const headerLinks = []

  const screenLinks = [
    { title: 'Go Back to Lobby', name: 'LobbyNavigator' },
    { title: 'Go Back', name: 'GuestWelcome' },
  ]

  return (
    <StubTemplate
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const GuestRegisterStub: React.FunctionComponent = (props) => {
  const headerTitle = ''

  const screenTitle = 'Register'

  const headerLinks = []

  const screenLinks = [
    { title: 'Go Back to Lobby', name: 'LobbyNavigator' },
    { title: 'Go Back', name: 'GuestWelcome' },
  ]

  return (
    <StubTemplate
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const GuestRegisterCodeStub: React.FunctionComponent = (props) => {
  const headerTitle = ''

  const screenTitle = 'Register Code'

  const headerLinks = []

  const screenLinks = [
    { title: 'Go Back to Lobby', name: 'LobbyNavigator' },
    { title: 'Go Back', name: 'GuestWelcome' },
  ]

  return (
    <StubTemplate
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const GuestWelcomeStub: React.FunctionComponent = (props) => {
  const headerTitle = ''

  const screenTitle = 'Welcome to PokerBaazi'

  const headerLinks = []

  const screenLinks = [
    { title: 'Go to Lobby', name: 'LobbyNavigator' },
    { title: 'Go to Register', name: 'GuestRegister' },
    { title: 'Go to Register via Code', name: 'GuestRegisterCode' },
    { title: 'Go to Login', name: 'GuestLogin' },
    { title: 'Go Back to Start', name: 'Start' },
  ]

  return (
    <StubTemplate
      headerShown={false}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const LobbyCashierStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Cashier'

  const screenTitle = 'Lobby Cashier'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = [
    { title: 'Go to Add Cash', name: 'CashierAddCash' },
    { title: 'Go to Withdraw', name: 'CashierWithdrawFunds' },
    { title: 'Go to Verify Account', name: 'CashierVerifyAccount' },
    { title: 'Go to My Transactions', name: 'CashierTransactions' },
  ]

  return (
    <StubTemplate
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const LobbyExploreStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Explore'

  const screenTitle = 'Lobby Explore'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = []

  return (
    <StubTemplate
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const LobbyMoreStub: React.FunctionComponent = (props) => {
  const headerTitle = 'More'

  const screenTitle = 'Lobby More'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = []

  return (
    <StubTemplate
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const LobbyRewardsStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Rewards'

  const screenTitle = 'Lobby Rewards'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = []

  return (
    <StubTemplate
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const TourneysListStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Tournament Details'

  const screenTitle = 'Tournament Details'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = [
    { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
    { title: 'Go to Lobby', name: 'LobbyNavigator' },
  ]

  return (
    <StubTemplate
      headerShown={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const TourneysListItemModalStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Tournament Details'

  const screenTitle = 'Tournament Details'

  const headerLinks = [{
    icon: 'header-question',
    name: 'BrowserView',
    params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
  }]

  const screenLinks = [
    { title: 'Open Satellites', name: 'TourneysSatellitesScreen' },
    { title: 'Go to Lobby', name: 'LobbyNavigator' },
  ]

  return (
    <StubTemplate
      headerShown={true}
      modal={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}

export const TourneysListSatelliteModalStub: React.FunctionComponent = (props) => {
  const headerTitle = 'Rewards'

  const screenTitle = 'Lobby Rewards'

  const headerLinks = [
    {
      icon: 'header-question',
      name: 'BrowserView',
      params: { title: 'Contact Us', uri: 'https://www.pokerbaazi.com/support' },
    },
  ]

  const screenLinks = []

  return (
    <StubTemplate
      headerShown={true}
      modal={true}
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
