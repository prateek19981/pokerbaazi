import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Animated, InteractionManager, TouchableOpacity, View } from 'react-native'
import Svg, { Circle, Ellipse } from 'react-native-svg'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { CardView, Carousel, IconHeader, Pagination, ScreenHeader } from '../../components'
import { colors } from '@theme'
import { Device, initBranch, trackScreenView } from '@utils'
import { mainCarousel, styles, tinyCarousel } from './lobby-home.styles'
import { MainCard, TinyCard } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { AudioPlayerComponent } from '@components'
import CardsData from './components/main-card/main-card-data.json'
import * as Haptics from 'expo-haptics'
import { GameListType } from '../../models/constants'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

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

  const tinyCarouselData = Object.keys(store?.AppConfigStore?.tinyCarousel || { })

  const authDetails = store.AuthDetails
  const { getNotificationsStatus, isNewNotificationsAvailable } = store.UserNotificationsStore
  const hasOpenTables = store.PokerTables.hasOpenTables

  const { showStats, showImage } = getMainCardInfo()
  const branchUnsubscribe = useRef(null)

  useEffect(() => {
    (async () => {
      store.AppBannersStore.fetchAppBanners()
      await trackScreenView("Home")
      store.AudioPlayerStore.setCurrentTime(0)
      store.AudioPlayerStore.setForcePause(false)
      branchUnsubscribe.current = await initBranch(navigation, true)
    })()
    return () => {
      store.AudioPlayerStore.setForcePause(true)
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      getNotificationsStatus('Lobby-home')
    }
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
        store.PokerTables.isVibrationSelected && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).then()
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
              navigation.navigate('HomePrivateGames')
              break
            case 'sit-and-go':
              Alert.alert('Coming Soon')
              break
            case 'nps':
              navigation.navigate('SpecialSeries')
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

  const renderTinyItem = useCallback(({ item }) => { return (<TinyCard preset={item} />) }, [])

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => { return (<Pagination animatedIndex={animatedIndex} total={data.length} />) }, [])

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

  const navigateToCashier = () => {
    navigation.navigate('Cashier')
  }

  const navigateToNotifications = () => {
    navigation.navigate('UserNotifications')
  }

  const navigateToSpecialSeries = () => {
    navigation.navigate('SpecialSeries')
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
  const getCenterComponent = () => (
    <AudioPlayerComponent
      audio={'npsMusic'}
      loops={-1}
      playerType={'mini'}
      onPress={navigateToSpecialSeries}
      tag={'HOME'}
    />
  )

  return (
    <View style={styles.Container}>
      <Svg height="160" width="100%" style={styles.BackgroundImage}>
        <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </Svg>
      <ScreenHeader rightComponent={getRightComponent()} centerComponent={getCenterComponent()} showUserAvatar={true} avatarImage={authDetails.avatarImage} />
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
        {tinyCarouselData?.length > 0 && (
          <Carousel
            width={tinyCarousel.width}
            itemWidth={tinyCarousel.width}
            data={tinyCarouselData}
            renderItem={renderTinyItem}
            renderPagination={renderTinyPagination}
          />
        )}
      </CardView>
      <Carousel
        width={mainCarousel.width}
        itemWidth={mainCarousel.itemWidth}
        initialIndex={0}
        data={Object.keys(CardsData)}
        contentContainerStyle={styles.MainCarouselContent}
        style={styles.MainCarousel}
        autoplay={isFocused}
        loop
        interval={5000}
        renderItem={renderMainItem}
      />

      {/* {renderTestTables()} */}
    </View>
  )
})
