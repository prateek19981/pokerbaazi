import React, { FunctionComponent, useCallback, useEffect, useRef } from 'react'
import { Alert, Animated, BackHandler, InteractionManager, TouchableOpacity, View, NativeModules } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  AudioPlayerComponent,
  CardView,
  Carousel,
  HeaderAddCashButton,
  IconHeader,
  Nudge,
  Pagination,
  ScreenHeader,
  TinyCarousel,
} from '@components'
import { AppHaptics, CustomSvg, deeplinkNavigate, Device, initBranch, Storage, trackScreenView } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { DIALOG_STATE, GAME_LIST_TYPE } from '@constants'

import { MainCard, TinyCard } from './components'
import { mainCarouselStyle, styles, tinyCarouselStyle } from './lobby-home.styles'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}
const screenId = 'LobbyHome'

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

  const { mainBanners: _mainBanners } = store.AppStaticConfigStore
  const mainBanners = [..._mainBanners, {
    type: 'zoom-game',
    titleOne: 'Zoom',
    titleTwo: ' Games',
    imageSrc: 'CashGames',
    imageUri: '',
    contentTextColor: '#FFFFFF',
    backgroundColor: '#041B67',
    buttonText: 'VIEW ALL',
    buttonBackgroundColor: '#041B67',
    buttonBorderColor: '#FFFFFF',
    buttonTextColor: '#FFFFFF',
    showEyeButton: false,
    toolTipText:
      "Poker games played with a minimum buy-in but not a pre-determined fixed amount. Players start with a chip stack equal to their buy-in amount. Players compete to win other players' chips.",
    helperText: 'Now playing',
    helperText2: '652',
    locked: true,
    onTap: {
      type: 'navigation',
      screen: 'HomeZoomGames',
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: "HomeZoomGames"
      },
      params: {
      },
    },
  }]

  const { tinyCarousel = {}, homeLobbyBanners = [] } = store.AppConfigStore
  const tinyCarouselData = Object.keys(tinyCarousel || { })

  const { avatarImage, totalPlayers, totalTournaments } = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore

  const { showStats, showImage } = getMainCardInfo()
  const branchUnsubscribe = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert(
          translate('commonMessages.holdOn'),
          translate('commonMessages.exitPokerbaazi'),
          [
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
      store.CashierStore.getPendingBonus(true)

      trackScreenView("Home")
      await store.UserStore.getProfileDetails("Home", ['personal_info'])
      branchUnsubscribe.current = await initBranch(navigation, true)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync(data => {
          if (data) {
            const item = JSON.parse(data.data)
            deeplinkNavigate(navigation, item, store.AuthStore.isLoggedIn)
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store.AuthStore.isLoggedIn)
        Storage.remove('IOS_NOTIFICATION', false)
      }
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      store.CashierStore.getCashierData('balance-home', false, false)
      Device.isFull && store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
    }
  }, [isFocused])

  // TODO: NEED TO REMOVE cash-game KEY AFTER BACK END CORRECTION
  const totalPlayersStats = {
    'cash-game': { count: totalPlayers, label: 'Now Playing' },
    'cash-games': { count: totalPlayers, label: 'Now Playing' },
    'tournaments': { count: totalTournaments, label: 'Tournaments Running' },
    'freerolls': { count: totalTournaments, label: 'Tournaments Running' },
  }

  const showDialog = useRef(() => {
    store.ToasterStore.showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'commonMessages.featureLocked',
      message: 'commonMessages.installAppMessage',
    })

  }).current

  const navigateTo = useRef((data) => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    InteractionManager.runAfterInteractions(() => {
      if (Device.isFree && data?.locked) {
        showDialog()
      } else if (data?.onTap?.redirectionType) {
        deeplinkNavigate(navigation, data.onTap, store.AuthStore.isLoggedIn)
      }

    })
  }).current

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
      const { type, ...customProps } = item
      return (
        <Animated.View style={{ transform }}>
          <MainCard
            customProps={customProps}
            preset={type}
            totalPlayersStats={totalPlayersStats[type]}
            onViewTapped={navigateTo}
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

  const navigateToNotifications = () => { navigation.navigate('UserNotifications') }

  const onRetryFailedPayment = () => { navigation.navigate('CashierAddCash') }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance/>
      {
        Device.isFull &&
         <TouchableOpacity onPress={() => navigateToNotifications()}>
           <IconHeader icon='header-notification' color={colors.palette.white} size={24} style={styles.TableRoundButton} />
           {isNewNotificationsAvailable &&
            <CustomSvg.Svg height='8' width='8' style={styles.NotificationDot}>
              <CustomSvg.Circle cx='4' cy='4' r='4' fill={colors.palette.red06} />
            </CustomSvg.Svg>}
         </TouchableOpacity>
      }
    </View>
  )

  const getCenterComponent = () => <AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />

  return (
    <View style={styles.Container}>
      <CustomSvg.Svg height="160" width="100%" style={styles.BackgroundImage}>
        <CustomSvg.Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </CustomSvg.Svg>
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={getCenterComponent()}
        avatarImage={avatarImage}
      />
      <CardView
        style={[
          styles.Card,
          {
            height: tinyCarouselStyle.height,
            marginTop: tinyCarouselStyle.marginTop,
            width: tinyCarouselStyle.width,
            backgroundColor: colors.palette.white,
            shadowColor: colors.palette.shadowColor,
          },
        ]}
      >
        {
          tinyCarouselData?.length
            ? <Carousel
              width={tinyCarouselStyle.width}
              itemWidth={tinyCarouselStyle.width}
              data={tinyCarouselData}
              renderItem={renderTinyItem}
              renderPagination={renderTinyPagination}
            />
            : null
        }
      </CardView>

      {
        Device.isFree && homeLobbyBanners?.length
          ? <View style={styles.Banners}>
            <TinyCarousel tournamentBanners={homeLobbyBanners} height={90} showPaginationDots={false} />
          </View>
          : null
      }

      <Carousel
        width={mainCarouselStyle.width}
        itemWidth={mainCarouselStyle.itemWidth}
        initialIndex={0}
        data={mainBanners}
        contentContainerStyle={styles.MainCarouselContent}
        style={styles.MainCarousel}
        autoplay={isFocused}
        loop
        interval={5000}
        renderItem={renderMainItem}
      />
      {Device.isFull && lastTransaction.paymentStatus?.toLowerCase() === 'failed' && (
        <Nudge
          title={translate('lobbyHome.addCashNudge')}
          description={translate('lobbyHome.topUpBalanceNow')}
          actionText={translate('lobbyHome.retryNow')}
          onAction={onRetryFailedPayment}
          onClose={store.PaymentStore.clearLastTransaction}
        />
      )}
    </View>
  )
})
