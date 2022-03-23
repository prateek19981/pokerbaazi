import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, View } from 'react-native'
import { CommonActions, StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, TinyCarousel, Tooltip } from '@components'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { Device, images, TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE } from '@constants'

import { FilterButtons, GameList } from './components'
import { makeStyles } from './home-cash-games.styles'

export interface HomeCashGamesProps {
  route: any,
  showBanners?: boolean
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { screen: 'Cash', goBackRoute: 'HomeCashGames', goBackRouteParams: { gameListType: GAME_LIST_TYPE.CASH_GAME } },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER }
  }
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { isLoading, isFailed, filteredList, filterDetails } = store.HomeCashGamesGroupsStore
  const { showBanners = true, route } = props
  const gameListType = route?.params?.gameListType
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME

  const showCustomPracticeGame = isCashGames && store.CashierStore.isBalanceInitiallyFetched && store.CashierStore.totalBalance < 10
  const practiceGamesItem = showCustomPracticeGame && store.HomeCashGamesGroupsStore.getSingleItemByCoinTypeGameId(COIN_TYPE.PRACTICE, [GAME_ID.HOLD_EM])

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const cashGamesListBanners = store?.AppConfigStore?.cashGamesList

  const onPress = useRef((item) => {
    trackCustomEvent(
      item.coinType === COIN_TYPE.CASH
        ? TRACK_EVENTS.CASH_STAKE_SELECTED
        : (isCashGames ? TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED : TRACK_EVENTS.PRACTICE_STAKE_SELECTED),
      store.AuthStore,
      { ...item },
    )
    navigation.navigate('HomeCashGamesItemModal', { item })
  }).current
  const fetchData = useRef(async () => {
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }).current

  const onBackButtonPress = async () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
  }

  useEffect(() => {
    if (store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        setTimeout(() => {
          const popAction = StackActions.pop(1)
          navigation.dispatch(popAction)
        }, 200)

      })
    } else {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      if (store.isLobbyConnected) {
        await store.HomeCashGamesGroupsStore.fetch(gameListType)
        setFetchingData(false)
      }
    })
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
          <Icon style={styles.IconStyle} name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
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

  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {isCashGames
          ? <>
            <ScreenHeader
              rightComponent={getRightComponent()}
              title={customProps.title}
              showTitleDropDown
              onBackButtonPress={onBackButtonPress}
            />
            <FilterButtons filterDetails={filterDetails} />
          </>
          : null}
        {cashGamesListBanners && showBanners && <TinyCarousel tournamentBanners={cashGamesListBanners} from={GAME_LIST_TYPE.CASH_GAME}/>}
        <View style={styles.ListContainer}>
          {
            isFailed
              ? (<GenericErrorLottie
                detail={translate(`emptyStateMessages.noInternetAvailable`)}
                actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                lottieSource={images['image_no_internet']}
                isLottie={false}
                isImage={true}
                onPress={fetchData}
              />)
              : (
                <GameList
                  isLoading={isLoading}
                  isRefreshing={isRefreshing}
                  isPlaceholderVisible={isFetchingData || isLoading}
                  list={practiceGamesItem ? [practiceGamesItem, ...filteredList] : filteredList}
                  onRefresh={onRefresh}
                  onItemPress={onPress}
                  showEmptyFooter = {gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                  gameListType={gameListType}
                />
                )
          }
        </View>
      </CustomImageBackground>
    </View>
  )
})
