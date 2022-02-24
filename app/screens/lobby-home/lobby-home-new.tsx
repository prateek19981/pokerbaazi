import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  BackHandler,
  FlatList,
  NativeModules,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import SectionRedirection from './assets/section-redirection.svg'
import {
  AudioPlayerComponent,
  CustomImage,
  HeaderAddCashButton,
  IconHeader,
  Nudge,
  ScreenHeader,
  CustomImageBackground, CustomScrollBar,
} from '@components'
import {
  AppHaptics,
  CustomSvg,
  deeplinkNavigate,
  Device,
  images,
  initBranch,
  Storage,
  trackCustomEvent,
  trackScreenView,
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { HOME_BANNERS_MARGIN_H, makeStyles } from './lobby-home-new.styles'
import { config } from '@config'
import { GameListItem } from '../home-cash-games/components/game-list-item/game-list-item'
import { GAME_LIST_TYPE } from '@constants'
import { Sentry } from '@services'
import { ImageStyle } from 'react-native-fast-image'

const recentlyPlayedCache = {}

export interface LobbyHomeNewProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

export const LobbyHomeNew: FunctionComponent<LobbyHomeNewProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  const [isRefreshing, setRefreshing] = useState(false)

  const { homeConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const recentlyPlayedCashGames = store.PokerTables.recentlyPlayedCashGames

  const { avatarImage } = store.AuthStore
  const authDetails = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore
  const { list } = store.HomeCashGamesGroupsStore

  const { specialThemeAnthemConfig } = store.AppStaticConfigStore

  const branchUnsubscribe = useRef(null)

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
      }
    })()
  }, [store.isLobbyConnected, isFocused])

  // useEffect(() => {
  //   const removeNetInfo = NetInfo.addEventListener((state) => {
  //     if (state.isConnected && !store.isSfsLobbyConnected) {
  //       store.sfsLobbyConnector.initSFS()
  //     }
  //   })
  //   return () => removeNetInfo()
  // }, [])

  const onPress = useRef((item) => {
    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.recentlyPlayedCashItemClicked`),
      {
        ...item
      },
    )
    navigation.navigate('HomeCashGamesItemModal', { item })
  }).current

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", translate('commonMessages.exitPokerbaazi'), [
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
          if (data?.data) {
            try {
              const item = JSON.parse(data.data)
              deeplinkNavigate(navigation, item, store.AuthStore.isLoggedIn)
            } catch (err) {
              Sentry.log(`CTNotification Error - ${JSON.stringify(err)}`)
            }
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
    if (!store.isAppminimized && !store.isSfsLobbyConnected) {
      store.sfsLobbyConnector && store.sfsLobbyConnector.initSFS()
    }
  }, [store.isAppMinimized])

  useEffect(() => {
    if (isFocused) {
      store.CashierStore.getCashierData('balance-home', false, false)
      store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
    }
  }, [isFocused])

  const getAppConfig = async() => {
    setRefreshing(true)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
    await store.CashierStore.getCashierData('balance-home', false, false)
    await store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
  }

  const navigateTo = (data, sectionName = "") => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    trackCustomEvent(
      authDetails,
      translate(`trackingEventNames.homeScreenItemClicked`),
      {
        bannerName: data.name || "",
        bannerText: data.buttonText || "",
        bannerType: sectionName
      }
    )
    deeplinkNavigate(navigation, data, store.AuthStore.isLoggedIn)
  }

  const navigateToNotifications = () => { navigation.navigate('UserNotifications') }

  const onRetryFailedPayment = () => { navigation.navigate('CashierAddCash') }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButton} amountTextStyle={styles.AmountText} />
      <TouchableOpacity onPress={() => navigateToNotifications()}>
        <IconHeader icon='header-notification' color={isDark ? colors.palette.white : colors.palette.black} size={24} style={styles.TableRoundButton} />
        {isNewNotificationsAvailable &&
        <CustomSvg.Svg height='8' width='8' style={styles.NotificationDot}>
          <CustomSvg.Circle cx='4' cy='4' r='4' fill={colors.palette.red06} />
        </CustomSvg.Svg>}
      </TouchableOpacity>
    </View>
  )

  const renderItem = useCallback(({ item }, section) => {
    const animatedButtonScale = new Animated.Value(1)

    const onPressIn = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 0.95,
        useNativeDriver: true,
        duration: 150,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 100,
      }).start()
    }

    const animatedScaleStyle = {
      transform: [{ scale: animatedButtonScale }]
    }

    let width = section.itemWidth
    let height = section.itemHeight
    let marginHorizontalMultiple = 2
    let marginBottomFinal = 16
    let marginRightFinal = section.marginRight
    if (!section.isHorizontal) {
      marginHorizontalMultiple = marginHorizontalMultiple + (section.itemsPerRow - 1)
      width = (Device.screenWidth - (screenMargin * marginHorizontalMultiple)) / section.itemsPerRow
      if (section.forceDimensionsOverride && width > section.itemWidth) width = section.itemWidth
      height = width * section.itemHeight / section.itemWidth
      marginBottomFinal = section.marginBottom
      marginRightFinal = screenMargin
    }
    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => navigateTo(item, section.key)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[
          styles.SectionBanner,
          section.itemShadow && styles.SectionBannerShadow,
          { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
        ]}
      >
        <Animated.View style={animatedScaleStyle}>
          <CustomImage
            resizeMode={'cover'}
            style={{ ...styles.SectionBannerImage, width, height } as ImageStyle}
            source={{ uri: item.imageUri }}
            placeholder={images['image_placeholder']}
          />
        </Animated.View>
        {section.showTitle && <Text style={[styles.ItemTitle, section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...homeConfigTheme.buttonTextStyle }]}>{item.buttonText}</Text>}
      </TouchableOpacity>
    )
  }, [])

  const indicators = useRef({}).current
  const [wholeWidth, setWholeWidth] = useState({})
  const [visibleWidth, setVisibleWidth] = useState({})

  const renderScrollSection = (section) => {

    const { showCustomScrollbar } = section
    if (showCustomScrollbar && !indicators[section.key]) {
      indicators[section.key] = new Animated.Value(0)
    }

    if (section.isHorizontal) {

      return (
        <View style={styles.SectionBannerContainer}>
          <AnimatedFlatList
            keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
            data={section.items}
            renderItem={(item) => renderItem(item, section)}
            contentContainerStyle={styles.SectionBannersScrollableView}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth({ ...wholeWidth, [section.key]: width }) })}
            onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth({ ...visibleWidth, [section.key]: width }))}
            scrollEventThrottle={16}
            onScroll={showCustomScrollbar && Animated.event(
              [{ nativeEvent: { contentOffset: { x: indicators[section.key] } } }],
              {
                useNativeDriver: true
              }
            )}
          />
          { showCustomScrollbar && (
            <CustomScrollBar
              indicator={indicators[section.key]}
              visibleWidth={visibleWidth[section.key] || 0}
              wholeWidth={wholeWidth[section.key] || 1}
              containerWidth={50}
              indicatorWidth={15}
            />
          )}
        </View>
      )
    } else {
      const width = `${100 / (section.itemsPerRow || 1)}%`
      return (
        <View style={styles.SectionBannersScrollableVerticalView}>
          {
            section.items.map((item, index) => {
              return (
                <View style={{ width }} key={`${String(section.key)}-${String(index)}`}>
                  {renderItem({ item, index }, section)}
                </View>
              )
            })
          }
        </View>
      )
    }
  }

  const renderRecentlyPlayedItem = useCallback(({ item: cashGamesItem }) => {
    const recentlyPlayedItem = {
      bigBlind: cashGamesItem.bigBlind,
      coinType: 1,
      id: 0,
      gameId: cashGamesItem.gameType,
      listType: GAME_LIST_TYPE.CASH_GAME,
      minBuyIn: 0,
      playersCount: 0,
      smallBlind: cashGamesItem.smallBlind
    }
    const cacheKey = `${cashGamesItem.gameType}-${cashGamesItem.smallBlind}-${cashGamesItem.bigBlind}`
    if (list.length) {
      const realCashGamesItem = list.find(item => {
        return (
          (item.gameId === cashGamesItem.gameType) &&
          (item.smallBlind === cashGamesItem.smallBlind) &&
          (item.bigBlind === cashGamesItem.bigBlind)
        )
      })
      if (realCashGamesItem) {
        recentlyPlayedItem.minBuyIn = realCashGamesItem.minBuyIn
        recentlyPlayedItem.playersCount = realCashGamesItem.playersCount
      } else {
        recentlyPlayedItem.minBuyIn = recentlyPlayedCache[cacheKey]?.minBuyIn || 0
        recentlyPlayedItem.playersCount = recentlyPlayedCache[cacheKey]?.playersCount || 0
      }
    }

    recentlyPlayedCache[cacheKey] = recentlyPlayedItem

    return (
      <GameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={onPress}
      />
    )
  }, [list])

  const renderRecentlyPlayed = (section) => {
    const { showCustomScrollbar } = section
    if (showCustomScrollbar && !indicators[section.key]) {
      indicators[section.key] = new Animated.Value(0)
    }
    const slicedRecentlyPlayedCashGames = recentlyPlayedCashGames?.slice(0, 5) || []
    if (!slicedRecentlyPlayedCashGames.length)
      return null
    else if (slicedRecentlyPlayedCashGames.length === 1) {
      return (
        renderRecentlyPlayedItem({ item: slicedRecentlyPlayedCashGames[0] })
      )
    }
    return (
      <View style={styles.SectionBannerContainer}>
        <AnimatedFlatList
          horizontal={true}
          keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
          contentContainerStyle={styles.RecentlyPlayedScrollableView}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          // scrollEnabled={slicedRecentlyPlayedCashGames.length > 1}
          onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth({ ...wholeWidth, [section.key]: width }) })}
          onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth({ ...visibleWidth, [section.key]: width }))}
          scrollEventThrottle={16}
          onScroll={showCustomScrollbar && Animated.event(
            [{ nativeEvent: { contentOffset: { x: indicators[section.key] } } }],
            {
              useNativeDriver: true
            }
          )}
          data={slicedRecentlyPlayedCashGames}
          renderItem={renderRecentlyPlayedItem}
        />
        { showCustomScrollbar && (
          <CustomScrollBar
            indicator={indicators[section.key]}
            visibleWidth={visibleWidth[section.key] || 0}
            wholeWidth={wholeWidth[section.key] || 1}
            containerWidth={50}
            indicatorWidth={15}
          />
        )}
      </View>
    )
  }

  const renderSectionBody = (section) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          return renderRecentlyPlayed(section)
        default:
          if (section.itemsKey) {
            section.items = store.AppConfigStore[section.itemsKey]
          }
          return renderScrollSection(section)
      }
    }
    return null
  }

  const renderSectionHeader = (section) => {
    return (
      <>
        <View style={styles.SectionHeader}>
          <View style={styles.SectionHeaderTextContainer}>
            {
              !(section.mainTitle === "") &&
              <Text
                style={[
                  styles.SectionMainTitle,
                  section.mainTitleStyle
                    ? section.mainTitleStyle
                    : homeConfigTheme.mainTitleStyle
                ]}
              >
                {section.mainTitle}
              </Text>
            }
            {
              !(section.subTitle === "") &&
              <Text
                style={[
                  styles.SectionSubTitle,
                  section.subTitleStyle
                    ? section.subTitleStyle
                    : homeConfigTheme.subTitleStyle
                ]}>
                {section.subTitle}
              </Text>
            }
          </View>
          {section.sectionRedirection?.redirectionAvailable &&
            <TouchableOpacity
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              onPress={() => navigateTo(section.sectionRedirection.deeplinkParams)}
            >
              <View
                style={[
                  styles.SectionHeaderRedirectionContainer,
                  section.sectionRedirection.redirectionContainerStyle
                    ? section.sectionRedirection.redirectionContainerStyle
                    : homeConfigTheme.redirectionContainerStyle
                ]}
              >
                {
                  !(section.sectionRedirection?.redirectionText === "") &&
                  <Text
                    style={[
                      styles.SectionRedirectionText,
                      section.sectionRedirection.redirectionTextStyle
                        ? section.sectionRedirection.redirectionTextStyle
                        : homeConfigTheme.redirectionTextStyle
                    ]}
                  >
                    {section.sectionRedirection?.redirectionText}
                  </Text>
                }
                <SectionRedirection fill={homeConfigTheme.redirectionIconStyle.fill ? homeConfigTheme.redirectionIconStyle.fill : '#000'} width={homeConfigTheme.redirectionIconStyle.width ? homeConfigTheme.redirectionIconStyle.width : 20}/>
              </View>
            </TouchableOpacity>
          }
        </View>
      </>
    )
  }

  const renderSection = (section) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          if (recentlyPlayedCashGames.length) {
            return (
              <View key={section.key} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
          break
        default:
          if (section.itemsKey && store.AppConfigStore[section.itemsKey]) {
            return (
              <View key={section.key} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
      }
    }
    return null
  }

  const renderHomeScreen = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getAppConfig} />}
    >
      <View style={styles.SectionParentContainer}>
        {homeConfig.sections.map(renderSection)}
      </View>
    </ScrollView>
  )

  const getCenterComponent = () => {
    if (specialThemeAnthemConfig?.enabled) {
      return (<AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />)
    } else {
      return (<></>)
    }
  }

  return (
    <View
      style={[
        styles.Container,
        homeConfigTheme.homeContainerStyle
      ]}
    >
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        <ScreenHeader
          rightComponent={getRightComponent()}
          centerComponent={getCenterComponent()}
          avatarImage={avatarImage}
          containerStyle={
            homeConfigTheme?.headerStyle ? homeConfigTheme?.headerStyle : styles.HeaderContainer
          }
          showUsername={!specialThemeAnthemConfig?.enabled}
          leftContainerStyle={specialThemeAnthemConfig?.enabled ? { width: 100 } : { width: 200 }}
          barStyle={'light-content'}
        />
        {renderHomeScreen()}
        {lastTransaction.paymentStatus?.toLowerCase() === 'failed' && (
          <Nudge
            title={'Add cash and head to the felts'}
            description={'Top-up your cash balance now!'}
            actionText={'RETRY NOW'}
            onAction={onRetryFailedPayment}
            onClose={store.PaymentStore.clearLastTransaction}
          />
        )}
      </CustomImageBackground>
    </View>
  )
})
