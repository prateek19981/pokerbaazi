import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { Header, Tooltip } from 'react-native-elements'
import { useObserver } from 'mobx-react-lite'

import { LobbyReconnectingLoader, HeaderIcon } from '../../components'
import { colors } from '../../theme'
import { useStores } from '../../models'

import { List, FilterButtons } from './components'
import styles from './lobby-cash-games.styles'

import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'

const buttonActiveOpacity = 0.6

export interface LobbyCashGamesProps {
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 220,
  dropDownWidth: 230,
}

const dropDownData = [{
  title: 'My Tickets',
  Icon: MyTickets
}, {
  title: 'Registered Tourneys',
  Icon: RegisteredTourneys
}, {
  title: 'Leaderboards',
  Icon: LeaderBoards
}, {
  title: 'Tutorial',
  Icon: LeaderBoards
}, {
  title: 'How to play tournaments',
  Icon: LeaderBoards
}]

export const LobbyCashGamesScreen: FunctionComponent<LobbyCashGamesProps> = () => {
  const [isShowReconnectingLoader] = useState(false)
  const store = useStores()

  const navigation = useNavigation()

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ Icon, title }, index) => (
        <TouchableOpacity
          key={`-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
        >
          <Icon />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getLeftComponent = () => (
    <HeaderIcon
      onPress={() => navigation.goBack()}
      icon="back"
      style={styles.IconBack}
    />
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRight}>
      <HeaderIcon
        icon="wallet"
        style={[styles.Icon, styles.IconWallet]}
      />
      <Tooltip
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <HeaderIcon
          icon="more"
          style={[styles.Icon, styles.IconMore]}
        />
      </Tooltip>
    </View>
  )

  const getCenterComponent = () => (
    <TouchableOpacity
      style={styles.BlurModalButton}
      onPress={() => navigation.navigate('Modal')}
    >
      <Text style={styles.TitleText}>{customProps.title}</Text>
      <View style={styles.HeaderTextTriangle}/>
    </TouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>
      <Header
        containerStyle={styles.Header}
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        rightComponent={getRightComponent()}
      />
      <FilterButtons
        filterDetails={store.CashGameStore.groups.filterDetails}
      />
      <View style={styles.ListContainer}>
        <List
          connected={!isShowReconnectingLoader}
          groups={store.CashGameStore.groups}
        />
      </View>
      {isShowReconnectingLoader && <LobbyReconnectingLoader visible={false}/>}
    </View>
  )
}
