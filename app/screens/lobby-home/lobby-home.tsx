import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, InteractionManager, TouchableOpacity, View, Text, Alert } from 'react-native'
import Svg, { Circle, Ellipse } from 'react-native-svg'
import { DrawerActions, TabActions, useIsFocused, useNavigation, useFocusEffect } from '@react-navigation/native'

import { CardView, Carousel, IconHeader, Pagination, ScreenHeader, StatusBar } from '../../components'
import { colors, Icon } from '@theme'
import { Device, trackCustomEvent } from '@utils'

import { mainCarousel, styles, tinyCarousel } from './lobby-home.styles'
import { MainCard, TinyCard } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import CardsData from './components/main-card/main-card-data.json'
import { config } from '@config'
import * as Haptics from 'expo-haptics'
import { GameListType } from '../../models/constants'
import { translate } from '../../i18n'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const mainCarouselData = Object.keys(CardsData)

const getMainCardInfo = () => {
  let showStats = false
  let showImage = false

  if (Device.screenHeight >= 678 + 60) {
    showStats = true
    showImage = true
  } else if (Device.screenHeight >= 596 + 40) {
    showImage = true
  } else if (Device.screenHeight >= 476 + 50) {
    showStats = true
  }

  return {
    showStats,
    showImage,
  }
}

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const tinyCarouselData = Object.keys(store.AppConfigStore.tinyCarousel)
  const authDetails = store.AuthDetails
  const screenNavigationEventName = translate(`trackingEventNames.screenNavigation`)
  const buttonClickEventName = translate(`trackingEventNames.buttonClick`)
  const { getNotificationsStatus, isNewNotificationsAvailable, isLoading, showDialog } = store.UserNotificationsStore
  const hasOpenTables = store.PokerTables.hasOpenTables

  const { showStats, showImage } = getMainCardInfo()
  const jumpToCashier = TabActions.jumpTo('Cashier')
  const [isNotificationAvailable, setIsNotificationAvailable] = useState(isNewNotificationsAvailable)

  useEffect(() => {
    isFocused && getNotificationsStatus('Lobby-home')
  }, [isFocused])

  const renderMainItem = useCallback(
    ({ item, animatedIndex, index }) => {
      const transform = [
        {
          scale: animatedIndex.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.75, 1, 0.75],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: animatedIndex.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [-50, 0, 50],
            extrapolate: 'clamp',
          }),
        },
      ]

      const switchTo = useRef((preset) => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).then()
        trackCustomEvent(authDetails, screenNavigationEventName, { "screen_name": preset }).then(() => {})
        InteractionManager.runAfterInteractions(() => {
          switch (preset) {
            case 'cash-games':
              navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
              break
            case 'tournaments':
              navigation.navigate('HomeTourney')
              break
            case 'freerolls':
              navigation.navigate('HomePracticeGames')
              break
            case 'open-face':
              Alert.alert('Coming Soon')
              break
            case 'private-tables':
              navigation.navigate('PokerPrivateTable')
              break
            case 'sit-and-go':
              Alert.alert('Coming Soon')
              break
            case 'nps':
              Alert.alert('Coming Soon')
              break
            default:
              break
          }
        })
      }).current

      const totalPlayersStats = {
        'cash-games': { count: authDetails.totalPlayers, label: 'Now Playing' },
        'tournaments': { count: authDetails.totalTournaments, label: 'Tournaments Running' },
        'freerolls': { count: authDetails.totalTournaments, label: 'Tournaments Running' },
      }

      return (
        <Animated.View style={{ transform }}>
          <MainCard
            preset={item}
            totalPlayersStats={totalPlayersStats[item]}
            onViewTapped={switchTo}
            onSeatTapped={() => {}}
            showEyeButton={true}
            showImage={showImage}
            showStats={showStats}
            toolTip={props.toolTip}
          />
        </Animated.View>
      )
    },
    [showImage, showStats, props.toolTip, navigation],
  )

  const renderTinyItem = useCallback(({ item }) => <TinyCard preset={item} />, [])

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => <Pagination animatedIndex={animatedIndex} total={data.length} />,
    [],
  )

  // const openTestTables = useCallback(async () => {
  //   const tableGroups = await store.HomeCashGamesGroups.fetch('cashGame')
  //   if (tableGroups?.length) {
  //     tableGroups.sort()
  //     const { gameId, gameType, coinType, bigBlind } = tableGroups[0]
  //     const tables = await store.HomeCashGamesTables.getCashGameTableList(gameId, 1, coinType, bigBlind)
  //     // tables.sort((t1, t2) => t2.currentPlayersCount - t1.currentPlayersCount)
  //     InteractionManager.runAfterInteractions(() => {
  //       const tablesToOpen = tables.slice(0, 3).map(table => ({ ...table, gameId, lobbyId: 1 }))
  //       navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: tablesToOpen } })
  //     })
  //   }
  // }, [])

  const openGameTables = useCallback(() => {
    // console.log(Date.now(), 'Navigating to PokerTableMain')
    InteractionManager.runAfterInteractions(() => {
      // console.log(Date.now(), 'Navigating to PokerTableMain - calling navigate')
      const buttonEventData = { "button_name": "Active Tables" }
      const eventData = { "screen_name": "PokerTableMain" }
      trackCustomEvent(authDetails, buttonClickEventName, buttonEventData).then(() => {})
      trackCustomEvent(authDetails, screenNavigationEventName, eventData).then(() => {})
      navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null } })
    })
  }, [])

  const renderGoToPoker = () => {
    const numberOfTables = store.PokerTables.openTables.length
    return numberOfTables ? (
      <TouchableOpacity style={styles.OpenTable} onPress={openGameTables} activeOpacity={0.6}>
        <Text style={styles.OpenTableText}>{numberOfTables} Active Table{numberOfTables > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
      </TouchableOpacity>
    ) : null
  }

  const navigateToCashier = () => {
    const eventData = { "screen_name": "Cashier" }
    trackCustomEvent(authDetails, screenNavigationEventName, eventData).then(() => {})
    navigation.dispatch(jumpToCashier)
  }

  const navigateToNotifications = () => {
    const eventData = { "screen_name": "UserNotifications" }
    trackCustomEvent(authDetails, screenNavigationEventName, eventData).then(() => {})
    navigation.navigate('UserNotifications')
  }

  const getRightComponent = () => (
    <>
      <TouchableOpacity onPress={() => navigateToCashier()}>
        <IconHeader icon="header-wallet" color={colors.palette.white} size={24} style={styles.TableRoundButton} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigateToNotifications()}>
        <IconHeader icon="header-notification" color={colors.palette.white} size={24} style={styles.TableRoundButton} />
        {isNewNotificationsAvailable &&
        <Svg height="8" width="8" style={styles.NotificationDot}>
          <Circle cx="4" cy="4" r="4" fill={colors.palette.red06} />
        </Svg>}
      </TouchableOpacity>
    </>
  )

  return (
    <View style={styles.Container}>
      <Svg height="160" width="100%" style={styles.BackgroundImage}>
        <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </Svg>
      <ScreenHeader
        rightComponent={getRightComponent()}
        showUserAvatar={true}
        avatarImage={authDetails.avatarImage}
      />
      <CardView
        style={[
          styles.Card,
          {
            height: tinyCarousel.height,
            marginTop: tinyCarousel.marginTop,
            width: tinyCarousel.width,
            backgroundColor: colors.palette.white,
            shadowColor: colors.palette.shadowColor,
          },
        ]}
      >
        <Carousel
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={renderTinyItem}
          renderPagination={renderTinyPagination}
        />
      </CardView>
      <Carousel
        width={mainCarousel.width}
        itemWidth={mainCarousel.itemWidth}
        initialIndex={0}
        data={mainCarouselData}
        contentContainerStyle={styles.MainCarouselContent}
        style={styles.MainCarousel}
        autoplay={isFocused}
        loop
        interval={5000}
        renderItem={renderMainItem}
      />
      {/* {renderTestTables()} */}
      {renderGoToPoker()}
    </View>
  )
})
