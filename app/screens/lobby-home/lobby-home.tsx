import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  InteractionManager,
  TouchableOpacity,
  View,
  BackHandler,
  Text,
  ActivityIndicator,
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { CardView, Carousel, IconHeader, Pagination, ScreenHeader } from '@components'
import { colors, Icon } from '@theme'
import { AppHaptics, Device, initBranch, trackScreenView, CustomSvg, convertNumberToCommasKLC } from '@utils'
import { mainCarousel, styles, tinyCarousel } from './lobby-home.styles'
import { MainCard, TinyCard } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import CardsData from './components/main-card/main-card-data.json'
import { GameListType } from '../../models/constants'
import { translate } from '@translate'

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
  const { getCashierData, totalBalance, isBalanceInitiallyFetched } = store.CashierStore
  const { personalInformation, getProfileDetails } = store.UserStore

  const hasOpenTables = store.PokerTables.hasOpenTables

  const { showStats, showImage } = getMainCardInfo()
  const branchUnsubscribe = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", translate(`commonMessage.exitPokerbaazi`), [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  useEffect(() => {
    (async () => {
      store.AppBannersStore.fetchAppBanners()
      await trackScreenView("Home")
      await getProfileDetails("Home", ['personal_info'])
      branchUnsubscribe.current = await initBranch(navigation, true)
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      getCashierData('balance-home')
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
        store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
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
              navigation.navigate('HomeSitAndGo')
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

  const navigateToCashier = () => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const navigateToNotifications = () => {
    navigation.navigate('UserNotifications')
  }

  const navigateToSpecialSeries = () => {
    navigation.navigate('SpecialSeries')
  }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={styles.AddCashButton} onPress={() => navigateToCashier()}>
        {isBalanceInitiallyFetched ? (
          <Text style={styles.AmountText}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</Text>
        ) : (
          <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'small'}/>
          </View>
        )}
        <View style={styles.AddIconWrapper}>
          <Icon name={'addition'} color={colors.palette.white} size={12}/>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigateToNotifications()}>
        <IconHeader icon="header-notification" color={colors.palette.white} size={24} style={styles.TableRoundButton} />
        {isNewNotificationsAvailable &&
        <CustomSvg.Svg height="8" width="8" style={styles.NotificationDot}>
          <CustomSvg.Circle cx="4" cy="4" r="4" fill={colors.palette.red06} />
        </CustomSvg.Svg>}
      </TouchableOpacity>
    </View>
  )
  const getCenterComponent = () => null

  return (
    <View style={styles.Container}>
      <CustomSvg.Svg height="160" width="100%" style={styles.BackgroundImage}>
        <CustomSvg.Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </CustomSvg.Svg>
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
