import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { StyleSheet, Alert, Text, View } from 'react-native'
import { CommonActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { FlashGameListCompact, CashGameListItemFree, HowToPlayTile, TinyCarousel, LoadProgress, CashGameListItem, CustomFlashList, CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, Tooltip, CashGameList } from '@components'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { countOccurrences, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { DIALOG_STATE, COIN_TYPE, GAME_ID, GAME_LIST_TYPE } from '@constants'

import { FilterButtons } from './components'
import { ZoomModalBuyIn } from './components/zoom-modal-buy-in/zoom-modal-buy-in'
import { makeStyles } from './home-cash-games.styles'
import { parseBool } from '@baazi-games/js-common-utils'

const screenId = 'CashGameListing'
export interface HomeCashGamesProps {
  route: any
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
    navigationParams: {
      screen: 'Cash',
      goBackRoute: 'HomeCashGames',
      goBackRouteParams: { gameListType: GAME_LIST_TYPE.CASH_GAME },
    },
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

  const isFocused = useIsFocused()
  const { route } = props
  const gameListType = route?.params?.gameListType
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const applyFilters = parseBool(route?.params?.applyFilters || false)

  const zoomGameSelected = useRef(null)
  const zoomGameBuyInRef = useRef(null)
  const flashListRef = useRef(null)
  const tooltipRef = useRef(null)

  const IsNotInitialization = !store.HomeCashGamesGroupsStore.initialization

  const showBanners = IsNotInitialization ? false : !store.AppStaticConfigStore.playStoreHideDetails
  const listBanners = IsNotInitialization ? false : isCashGames ? store?.AppConfigStore?.cashGamesList : store?.AppConfigStore?.freeRollList

  const showCustomPracticeGame = IsNotInitialization ? null : isCashGames && store.CashierStore.isBalanceInitiallyFetched && store.CashierStore.totalBalance < 10
  const practiceGamesItem = IsNotInitialization ? null : showCustomPracticeGame && store.HomeCashGamesGroupsStore.getSingleItemByCoinTypeGameId(COIN_TYPE.PRACTICE, [GAME_ID.HOLD_EM])

  const openTablesConfigIds = IsNotInitialization ? [] : store.PokerTables.openTablesConfigIds
  const showEmptyFooter = gameListType === GAME_LIST_TYPE.PRACTICE_GAME
  const isFlashList = applyFilters && parseBool(route?.params?.flash)
  const filterDetails = IsNotInitialization ? [] : isFlashList ? store.HomeCashGamesGroupsStore.zoomFilterDetails : store.HomeCashGamesGroupsStore.filterDetails
  const filteredList = IsNotInitialization ? [] : isFlashList ? store.HomeCashGamesGroupsStore.zoomGameList : store.HomeCashGamesGroupsStore.filteredList
  const list = practiceGamesItem ? [practiceGamesItem, ...filteredList] : filteredList

  const banners = (listBanners && showBanners) ? listBanners : null
  const activeLeaderboards = IsNotInitialization ? [] : store.PokerTables.activeLeaderboards
  const isFailed = IsNotInitialization ? false : store.PokerTables.isFailed

  const openDialog = useCallback((header, message, note = '', status = DIALOG_STATE.SORRY, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
  }, [])

  const showServerFullDialog = useCallback(async () => {
    openDialog('accountApi.warning', 'accountApi.allTablesOccupied')
  }, [])

  const showAlert = useCallback(() => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          navigation.navigate('PokerTableMain', {
            openTableIds: null,
            disableAnimation: true,
          })
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  }, [])

  const handleJoinZoomLobby = useCallback(async (item) => {
    if (!store.PokerTables.canJoinTables) {
      return showAlert()
    }
    store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    zoomGameSelected.current = item
    zoomGameBuyInRef.current.show(item)
  }, [])

  const onPress = useCallback(async (item) => {
    trackCustomEventFirebase(
      item.coinType === COIN_TYPE.CASH || item.coinTypeId === COIN_TYPE.CASH
        ? TRACK_EVENTS.CASH_STAKE_SELECTED
        : (isCashGames ? TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED : TRACK_EVENTS.PRACTICE_STAKE_SELECTED),
      store.AuthStore,
      { ...item },
    )
    if (item.listType === GAME_LIST_TYPE.ZOOM_GAME) {
      handleJoinZoomLobby(item)
    }
    else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }, [])

  const fetchData = useCallback(async () => {
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }, [])

  const onRefresh = useCallback(async () => {
    await fetchData()
  }, [])

  const onBackButtonPress = useCallback(async () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
  }, [goBackRoute])

  const applyInitialFilters = useCallback(() => {
    if (applyFilters) {
      const filters = {}
      Object.keys(route?.params).forEach(key => {
        filters[key] = parseBool(route?.params[key])
      })
      filterDetails.applyFilter(filters)
    }
  }, [applyFilters])

  useEffect(() => {
    if (!isFocused) {
      zoomGameBuyInRef.current?.hide(false)
    }
  }, [isFocused])

  // useEffect(() => {
  //   if (!(store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable')) {
  //     navigation.setParams({ from: null } as never)
  //   }
  // }, [store.PokerTables.isFocused])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }

    (async () => {
      if (store.isLobbyConnected && isFocused) {
        flashListRef?.current?.show()

        await Promise.all([
          fetchData(),
          store.HomeCashGamesGroupsStore.getActiveLeaderboards()
        ])

        flashListRef?.current?.hide()

        if (applyFilters) {
          applyInitialFilters()
        }

        store.HomeCashGamesGroupsStore.setInitialization(true)

      } else {
        store.HomeCashGamesGroupsStore.setInitialization(false)
      }
    }) ()

    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [store.isLobbyConnected, isFocused])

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

  const renderListItem = useCallback(
    ({ item }) => {
      const isActiveLeaderBoard = typeof activeLeaderboards !== 'undefined' ? activeLeaderboards[`${item.gameId}_${item.bigBlind}`] : false
      item = {
        ...item,
        isActiveLeaderBoard
      }
      if (Device.isFull) {
        return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      } else {
        return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      }
    },
    [onPress, openTablesConfigIds, activeLeaderboards],
  )

  const HeaderComponent = () => {
    return (
      <>
        { banners ? <TinyCarousel tournamentBanners={true} from={GAME_LIST_TYPE.CASH_GAME} showHowToPlay={true} showLb={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null }
        <FlashGameListCompact onPress={onPress} filterDetails={filterDetails} gameListType={gameListType} />
      </>
    )
  }

  const FreeHowToPlayPoker = () => (
    <View style={styles.FreeHowToPlayPoker}>
      <HowToPlayTile />
    </View>
  )

  console.log('Render HomeCashGames')

  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {isCashGames ? (
          <>
            <ScreenHeader
              rightComponent={getRightComponent()}
              title={customProps.title}
              showTitleDropDown
              onBackButtonPress={onBackButtonPress}
            />
            <FilterButtons
              filterDetails={filterDetails}
              onPress={store.isNewServerFull ? showServerFullDialog : null}
            />
          </>
        ) : null}
        <View style={styles.ListContainer}>
          {isFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={fetchData}
            />
          ) : isFocused && (
            <CustomFlashList
              data={list}
              bounces={true}
              ref={flashListRef}
              overScrollMode={'always'}
              scrollEventThrottle={16}
              renderItem={renderListItem}
              onRefresh={onRefresh}
              loaderComponent={<LoadProgress visible containerStyle={StyleSheet.absoluteFillObject}/>}
              ListEmptyComponent={() => (
                <GenericErrorLottie
                  detail={translate(`emptyStateMessages.noGamesAvailable`)}
                  lottieSource={images['image_no_results']}
                  isLottie={false}
                  isImage={true}
                />
              )}
              ListHeaderComponent={() => (list.length === 0 ? null : HeaderComponent())}
              ListFooterComponent={() => (
                Device.isFull
                  ? showEmptyFooter ? <View style={styles.FlatListFooter}/> : null
                  : <FreeHowToPlayPoker />
              )}
            />
          )}
        </View>
      </CustomImageBackground>
      {store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled &&
        <ZoomModalBuyIn ref={zoomGameBuyInRef} />}

    </View>
  )
})
