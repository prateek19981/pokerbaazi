import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, BackHandler, View, NativeModules, ScrollView, Text, FlatList, Animated, RefreshControl } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { ImageStyle } from 'react-native-fast-image'

import {
  AudioPlayerComponent,
  CustomImage,
  HeaderAddCashButton,
  IconHeader,
  Nudge,
  ScreenHeader,
  CustomImageBackground,
  CustomScrollBar,
  CustomTouchableOpacity,
  LoadProgress,
} from '@components'
import { AppHaptics, CustomSvg, deeplinkNavigate, Device, images, initBranch, Storage, TRACK_EVENTS, trackCustomEvent, trackScreenView, AudioPlayer } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { DIALOG_STATE, GAME_LIST_TYPE } from '@constants'
import { Sentry } from '@services'

import SectionRedirection from './assets/section-redirection.svg'
import { GameListItem } from '../home-cash-games/components/game-list-item/game-list-item'
import { LeaderboardDailyWinnings } from './components/leaderboard-daily-winnings/leaderboard-daily-winnings'

import { makeStyles, HOME_BANNERS_MARGIN_H } from './lobby-home-new.styles'
import { FTDBonusTileView } from './components/ftd-bonus-tile-view/ftd-bonus-tile-view'
// import { Logger } from '../../services/logger'
import { UsernameNudge } from './components/username-nudge/username-nudge'
import { styles } from './components/username-nudge/username-nudge.styles'
import { UpdateUsernameTileView } from './components/update-username-tile-view/update-username-tile-view'
import { UsernameUpdateConfirmationModal } from './components/username-update-confirmation-modal/username-update-confirmation-modal'

const recentlyPlayedCache = {}

export interface LobbyHomeNewProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const screenId = 'lobby-home'

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

export const LobbyHomeNew: FunctionComponent<LobbyHomeNewProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoaded, setLoaded] = useState(false)
  const [isUpdateUsernameLoading, setIsUpdateUsernameLoading] = useState(false)
  const [isUpdateUsernameModalVisible, setIsUpdateUsernameModalVisible] = useState(true)
  const [usernameErrorMessage, setUsernameErrorMessage] = useState('')
  const isInitialDataFetched = useRef(false)
  const [username, setUsername] = useState('')
  const [isUsernameUpdateConfirmationVisible, setUsernameUpdateConfirmationVisible] = useState(false)

  const { homeConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const { recentlyPlayedCashGames } = store.PokerTables

  const { avatarImage, saveUsername } = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore
  const { list } = store.HomeCashGamesGroupsStore
  const { ftdBonus, userNameDetails, changeUserNameStatusDetails } = store.UserStore
  const { specialThemeAnthemConfig } = store.AppStaticConfigStore

  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode
  const branchUnsubscribe = useRef(null)
  const animatedHeight = useRef(new Animated.Value(0)).current

  const height = 104

  const ftdAnimatedStyle = useRef({
    height: Animated.multiply(animatedHeight, height),
    marginBottom: Animated.multiply(animatedHeight, 24),
    marginTop: Animated.multiply(animatedHeight, 6),
    opacity: animatedHeight,
  }).current

  const getRequiredDetails = async (isInitialDataFetched) => {
    store.CashierStore.getCashierData('balance-home', false, false)
    const params = ['daily_lb_winnings', 'ftd_details', 'username_status', 'post_signup_bonus_code', 'personal_info']
    if (!isInitialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails("Home", params)
  }  

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
      }
    })()
  }, [store.isLobbyConnected, isFocused])

  const onPress = useRef((item) => {
    trackCustomEvent(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore,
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
      store.AppStaticConfigStore.fetchAppStaticConfig()

      trackScreenView("Home")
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
      setLoaded(true)
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  const getAppConfig = async() => {
    setRefreshing(true)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
    getRequiredDetails(false)
  }

  const navigateTo = (data, sectionName = "") => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    trackCustomEvent(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore,
      {
        bannerName: data.name || "",
        bannerText: data.buttonText || "",
        bannerType: sectionName
      }
    )
    deeplinkNavigate(navigation, data, store.AuthStore.isLoggedIn)
  }

  const navigateToNotifications = () => {
    AudioPlayer.playClickSound()
    navigation.navigate('UserNotifications')
  }

  const onRetryFailedPayment = () => { navigation.navigate('CashierAddCash') }

  useEffect(() => {
    if (isFocused) {
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
    }
  }, [isFocused])

  useEffect(() => {
    if (isLoaded) {
      Animated.timing(animatedHeight, {
        delay: 1000,
        duration: 500,
        toValue: showFtdTile ? 1 : 0,
        useNativeDriver: false,
      }).start()
    }
  }, [showFtdTile, isLoaded])

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButton} amountTextStyle={styles.AmountText} />
      <CustomTouchableOpacity onPress={() => navigateToNotifications()}>
        <IconHeader icon='header-notification' color={isDark ? colors.palette.white : colors.palette.black} size={24} style={styles.TableRoundButton} />
        {isNewNotificationsAvailable &&
        <CustomSvg.Svg height='8' width='8' style={styles.NotificationDot}>
          <CustomSvg.Circle cx='4' cy='4' r='4' fill={colors.palette.red06} />
        </CustomSvg.Svg>}
      </CustomTouchableOpacity>
    </View>
  )

  const renderItem = useCallback(({ item }, section) => {
    const animatedButtonScale = new Animated.Value(1)

    const onPressIn = () => {
      AudioPlayer.playClickSound()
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
      <CustomTouchableOpacity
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
            // placeholder={isDark ? images['image_placeholder_dark'] : images['image_placeholder_light']}
          />
        </Animated.View>
        {section.showTitle && <Text style={[styles.ItemTitle, section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...homeConfigTheme.buttonTextStyle }]}>{item.buttonText}</Text>}
      </CustomTouchableOpacity>
    )
  }, [isDark])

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
              { useNativeDriver: true }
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
    const animatedButtonScale = new Animated.Value(1)

    const customHeaderMainTitleStyle = section.mainTitleStyle ? { ...section.mainTitleStyle, ...homeConfigTheme.mainTitleStyle } : homeConfigTheme.mainTitleStyle
    const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

    const customHeaderSubTitleStyle = section.subTitleStyle ? { ...section.subTitleStyle, ...homeConfigTheme.subTitleStyle } : homeConfigTheme.subTitleStyle
    const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

    const onPressIn = () => {
      AudioPlayer.playClickSound()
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

    return (
      <>
        <View style={styles.SectionHeader}>
          <View style={styles.SectionHeaderTextContainer}>
            {
              !(section.mainTitle === "") &&
              <Text style={headerMainTitleStyle}>
                {section.mainTitle}
              </Text>
            }
            {
              !(section.subTitle === "") &&
              <Text style={headerSubTitleStyle}>
                {section.subTitle}
              </Text>
            }
          </View>
          {section.sectionRedirection?.redirectionAvailable &&
            <CustomTouchableOpacity
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              onPress={() => navigateTo(section.sectionRedirection.deeplinkParams)}
            >
              <Animated.View
                style={[
                  animatedScaleStyle,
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
                <SectionRedirection
                  fill={homeConfigTheme.redirectionIconStyle.fill ? homeConfigTheme.redirectionIconStyle.fill : '#000'}
                  width={homeConfigTheme.redirectionIconStyle.width ? homeConfigTheme.redirectionIconStyle.width : 20}/>
              </Animated.View>
            </CustomTouchableOpacity>
          }
        </View>
      </>
    )
  }

  useEffect(() => {
    console.log(' isUpdateUsernameModalVisible ===> ', isUpdateUsernameModalVisible);
    
  }, [isUpdateUsernameModalVisible])

  const handleUpdateUsername = (newUsername) => {
    setUsername(newUsername)
    setUsernameUpdateConfirmationVisible(true)
  }



  const renderSection = (section, index) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          if (recentlyPlayedCashGames.length) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
          break

        case "DAILY_WINNING":
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
              <LeaderboardDailyWinnings type={'home'}/>
            </View>
          )

        case "FTD_HOME_TILE":
          return (
            <Animated.View key={`section-${section.key}-${index}`} style={[styles.SectionContainer, ftdAnimatedStyle]} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
              <FTDBonusTileView />
            </Animated.View>
          )

        case "UPDATE_USERNAME_HOME_TILE":
          if (!userNameDetails?.isChanged && userNameDetails?.sessionCount > 0 && userNameDetails?.sessionCount < 3) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
                <UpdateUsernameTileView handleUpdateUsername={handleUpdateUsername} />
              </View>
            )
          }
          return null

        default:
          if (section.itemsKey && store.AppConfigStore[section.itemsKey]) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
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
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          isUpdateUsernameLoading
            ? <LoadProgress visible={true} />
            : <>
              <ScreenHeader
                rightComponent={getRightComponent()}
                centerComponent={getCenterComponent()}
                avatarImage={avatarImage}
                containerStyle={styles.HeaderContainer}
                showUsername={!specialThemeAnthemConfig?.enabled}
                leftContainerStyle={specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
                barStyle={'light-content'}
              />
              {renderHomeScreen()}
              {
                !userNameDetails?.isChanged && userNameDetails?.sessionCount === 3 ?
                  <UsernameNudge
                    isVisible={isUpdateUsernameModalVisible}
                    handleUpdateUsername={handleUpdateUsername}
                    isLoading={isUpdateUsernameLoading}
                    setIsVisible={() => setIsUpdateUsernameModalVisible(false)}
                    usernameErrorMessage={usernameErrorMessage}
                    setUsernameErrorMessage={setUsernameErrorMessage}
                  />
                  : null
              }
              {lastTransaction.paymentStatus?.toLowerCase() !== 'failed' && (
                <Nudge
                  title={'Add cash and head to the felts'}
                  description={'Top-up your cash balance now!'}
                  actionText={'RETRY NOW'}
                  onAction={onRetryFailedPayment}
                  onClose={store.PaymentStore.clearLastTransaction}
                />
              )}
              {
                isUsernameUpdateConfirmationVisible && <UsernameUpdateConfirmationModal
                  isVisible={isUsernameUpdateConfirmationVisible}
                  setVisible={setUsernameUpdateConfirmationVisible}
                  header={translate('userProfile.updateUsername') + ` "${username}"`}  
                  note={translate("userProfile.updateUsernameNote")}
                  buttons={[
                    {
                      actionText: 'CANCEL',
                      action: () => { setIsUpdateUsernameModalVisible(true) },
                      style: { button: styles.CancelButton, text: styles.CancelButtonText }
                    },
                    {
                      actionText: 'YES, SAVE',
                      action: async () => {
                        setIsUpdateUsernameLoading(true)
                        const resp = await store.UserStore.updateProfileDetails(screenId, {
                          username: username
                        })
                        setIsUpdateUsernameLoading(false)
                        if (resp?.error) {
                          setIsUpdateUsernameModalVisible(true)
                          setUsernameErrorMessage(resp?.error)
                        } else {
                          changeUserNameStatusDetails()
                          saveUsername(username)
                        }
                      },
                    },
                  ]}
                />
              }
            </>
        }
      </CustomImageBackground>
    </View>
  )
})
