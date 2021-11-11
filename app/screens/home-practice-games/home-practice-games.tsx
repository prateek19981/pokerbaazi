import React, { FunctionComponent, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native'

import { Tooltip, IconHeader, ScreenHeader, HeaderAddCashButton } from '@components'
import { colors, Icon, useTheme } from '@theme'
import { config } from '@config'
import { Device } from '@utils'

import { HomePracticeGamesTopNavigator } from '../../navigation/home-practice-games-navigator'
import { LOBBY_TYPE } from '@constants'
import { makeStyles } from './home-practice-games.styles'

export interface HomePracticeGamesProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

const customProps = {
  title: Device.isFree ? 'Free Games' : 'Freerolls & Practice',
  dropDownHeight: Device.isFree ? 90 : 180,
  dropDownWidth: Device.isFree ? 180 : 230,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: {}
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LOBBY_TYPE.PRACTICE_GAME }
  },
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { goBackRoute: null, goBackRouteParams: null }
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER }
  },
]

const dropDownDataFree = [
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER, title: 'How To Play Poker' }
  },
  {
    title: 'My Profile',
    IconName: 'lobby-drawer-my-profile',
    navigateTo: 'DrawerMyInfo',
    navigationParams: { goBackRoute: null, goBackRouteParams: null }
  },
]

const finalDropDownData = Device.isFree ? dropDownDataFree : dropDownData

export const HomePracticeGames: FunctionComponent<HomePracticeGamesProps> = props => {
  const navigation = useNavigation()
  const tooltipRef = useRef(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {finalDropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.DropDownItem}
          onPress={() => { navigateTo && navigation.navigate(navigateTo, navigationParams); tooltipRef.current.toggleTooltip() } }
        >
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      {Device.isFull && <HeaderAddCashButton/>}
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={() => {
          navigation.dispatch((state) => (
            CommonActions.reset({
              ...state,
              history: []
            })))
          navigation.navigate('LobbyNavigator')
        }}
      />
      <View style={styles.ListContainer}>
        <HomePracticeGamesTopNavigator {...props}/>
      </View>
    </View>
  )
}
