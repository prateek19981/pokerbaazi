import React, { FunctionComponent, useRef } from 'react'
import { StatusBar, Text, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native'

import { CustomTouchableOpacity, HeaderAddCashButton, IconHeader, ScreenHeader, Tooltip } from '@components'
import { Icon, useTheme } from '@theme'
import { config } from '@config'
import { Device } from '@utils'

import { HomePracticeGamesTopNavigator } from '../../navigation/home-practice-games-navigator'
import { LOBBY_TYPE } from '@constants'
import { makeStyles } from './home-practice-games.styles'
import { useStores } from '@models'

export interface HomePracticeGamesProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

const customProps = {
  title: Device.isFull ? 'Freerolls & Practice' : 'Free Games',
  dropDownHeight: Device.isFull ? 180 : 90,
  dropDownWidth: Device.isFull ? 230 : 180,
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
    navigationParams: { uri: config.HOW_TO_PLAY_POKER }
  },
]

const dropDownDataFree = [
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' }
  },
  {
    title: 'My Profile',
    IconName: 'lobby-drawer-my-profile',
    navigateTo: 'DrawerMyInfo',
    navigationParams: { goBackRoute: null, goBackRouteParams: null }
  },
]

const finalDropDownData = Device.isFull ? dropDownData : dropDownDataFree

export const HomePracticeGames: FunctionComponent<HomePracticeGamesProps> = props => {
  const from = props?.route?.params?.from
  const showAvatar = from === 'Lobby'
  console.log({ from, showAvatar })
  const navigation = useNavigation()
  const store = useStores()
  const tooltipRef = useRef(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  StatusBar.setBarStyle('light-content', false)

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {finalDropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity
          key={`key-${index}`}
          style={styles.DropDownItem}
          onPress={() => { navigateTo && navigation.navigate(navigateTo, navigationParams); tooltipRef.current.toggleTooltip() } }
        >
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance={!Device.isFull} addChipsButtonStyle={!Device.isFull ? styles.AddCashButtonFree : null} amountTextStyle={Device.isFull ? null : styles.AmountText}/>
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.inverseWhiteBlackColor}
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

  const getCenterComponent = () => {
    if (!showAvatar) {
      return (
        <Text style={styles.TitleStyle}>{customProps.title}</Text>
      )
    } else {
      return (<></>)
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        centerComponent={getCenterComponent()}
        avatarImage={showAvatar ? store.AuthStore.avatarImage : null}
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
