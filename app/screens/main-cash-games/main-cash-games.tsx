import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from 'react-native-elements'

import { LobbyReconnectingLoader, IconHeader, InternetError } from '../../components'
import { colors } from '../../theme'
import { useStores } from '../../models'

import { List, FilterButtons } from './components'
import { styles } from './main-cash-games.styles'

import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import { ScreenHeader } from '../../components/screen-header/screen-header'

const buttonActiveOpacity = 0.6

export interface MainCashGamesProps {
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 220,
  dropDownWidth: 230,
}

const dropDownData = [
  {
    title: 'My Tickets',
    Icon: MyTickets,
  },
  {
    title: 'Registered Tourneys',
    Icon: RegisteredTourneys,
  },
  {
    title: 'Leaderboards',
    Icon: LeaderBoards,
  },
  {
    title: 'Tutorial',
    Icon: LeaderBoards,
  },
  {
    title: 'How to play tournaments',
    Icon: LeaderBoards,
  },
]

export const MainCashGames: FunctionComponent<MainCashGamesProps> = () => {
  const [isShowReconnectingLoader] = useState(false)
  const store = useStores()

  const navigation = useNavigation()
  const { isTimeoutError } = store.CashGameStore.groups

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ Icon, title }, index) => (
        <TouchableOpacity key={`-${index}`} activeOpacity={buttonActiveOpacity} style={styles.DropDownItem}>
          <Icon/>
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRight}>
      <IconHeader icon="wallet" style={[styles.Icon, styles.IconWallet]}/>
      <Tooltip
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="more" style={[styles.Icon, styles.IconMore]}/>
      </Tooltip>
    </View>
  )

  const getCenterComponent = () => (
    <TouchableOpacity style={styles.BlurModalButton} onPress={() => navigation.navigate('MainNavigationModal')}>
      <Text style={styles.TitleText}>{customProps.title}</Text>
      <View style={styles.HeaderTextTriangle}/>
    </TouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader
        containerStyle={styles.Header}
        centerComponent={getCenterComponent()}
        rightComponent={getRightComponent()}
      />
      <FilterButtons filterDetails={store.CashGameStore.groups.filterDetails}/>
      <View style={styles.ListContainer}>
        {
          isTimeoutError
            ? (<InternetError connectionStatus={() => {
            }}/>)
            : (<List connected={!isShowReconnectingLoader} groups={store.CashGameStore.groups}/>)
        }
      </View>
      {isShowReconnectingLoader && <LobbyReconnectingLoader visible={false}/>}
    </View>
  )
}
