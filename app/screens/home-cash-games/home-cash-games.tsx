import React, { FunctionComponent, useEffect, useRef, useState, useCallback } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { CommonActions, StackActions, useNavigation, useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  Tooltip,
  CustomImageBackground,
  GenericErrorLottie,
  IconHeader,
  TinyCarousel,
  ScreenHeader,
  HeaderAddCashButton,
} from '@components'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { Device, images, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { GAME_LIST_TYPE } from '@constants'

import { GameList, FilterButtons } from './components'
import { styles } from './home-cash-games.styles'
import { ZoomModalBuyIn } from '../home-zoom-games/components/zoom-modal-buy-in/zoom-modal-buy-in'

enum GameId {
  Holdem = 1,
}
export interface HomeCashGamesProps {
  route: any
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
    navigationParams: { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER },
  },
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    isLoading,
    isZoomLoading,
    isFailed,
    isZoomFailed,
    filteredList,
    filterDetails,
    cashGameList,
    zoomGameList,
    fetchZoomList,
    joinZoomLobby,
    openBuyInModal,
    setBuyInModal,
    leaveZoomLobby,
    joinZoomGameRequest,
    zoomTableData,
    zoomLobbyName,
    zoomLobbyData,
    setZoomLobbyData,
    setZoomTableData,
  } = store.HomeCashGamesGroupsStore
  const { showBanners = true, route } = props
  const gameListType = route?.params?.gameListType
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const [zoomGameItem, setZoomGameItem] = useState(null)
  const zoomGameBuyIn = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)
  const [isTableLoading, setTableLoading] = useState(false)

  const tooltipRef = useRef(null)

  const cashGamesListBanners = store?.AppConfigStore?.cashGamesList
  useEffect(() => {
    if (Object.keys(zoomTableData).length > 0 && zoomGameItem) {
      setBuyInModal(false)
      zoomGameBuyIn.current && zoomGameBuyIn.current.hide(false)
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [
            {
              roomId: zoomTableData.tableName,
              serverAddress: zoomTableData.serverAddress,
              newGameEngine: true,
              gameId: GameId[zoomGameItem.gameVarient],
              id: zoomTableData.tableName.replaceAll(' ', '-'),
              ...zoomLobbyData,
            },
          ],
          disableAnimation: true,
        },
      })
      setTableLoading(false)
    }
  }, [zoomTableData])
  useEffect(() => {
    if (openBuyInModal) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.show(zoomGameItem)
    }
  }, [openBuyInModal])

  useFocusEffect(
    useCallback(() => {
      return () => {
        setZoomTableData({})
        // setZoomLobbyData({})
      }
    }, []),
  )

  const onPress = useRef((item) => {
    if (item.listType === GAME_LIST_TYPE.ZOOM_GAME) {
      zoomGameBuyIn.current.show(item)
      setZoomGameItem(item)
      joinZoomLobby(item.roomName)
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current
  const fetchData = useRef(async () => {
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    fetchZoomList(GAME_LIST_TYPE.ZOOM_GAME)
    await fetchData()
    setRefreshing(false)
  }).current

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
      navigation.setParams({ from: null })
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      if (store.isLobbyConnected) {
        fetchZoomList(GAME_LIST_TYPE.ZOOM_GAME)
        await fetchData()
        setFetchingData(false)
      }
    })
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(
        translate('trackingEventNames.freeGamesClick'),
        store.AuthStore.userNickname,
        store.AuthStore.userId,
      )
    }
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const onPressBuyIn = useRef((buyInAmount) => {
    setTableLoading(true)
    joinZoomGameRequest(buyInAmount)
  }).current

  const handleBuyInModal = () => {
    leaveZoomLobby(zoomLobbyName)
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.DropDownItem}
          onPress={() => {
            navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })
            tooltipRef.current.toggleTooltip()
          }}
        >
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton />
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
        <IconHeader
          icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}
        />
      </Tooltip>
    </View>
  )

  const keyExtractor = useRef((item, index) => item.id || item.roomName + index).current

  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {isCashGames ? (
          <>
            <ScreenHeader
              rightComponent={getRightComponent()}
              title={customProps.title}
              showTitleDropDown
              onBackButtonPress={() => {
                navigation.dispatch((state) =>
                  CommonActions.reset({
                    ...state,
                    history: [],
                  }),
                )
                navigation.navigate('LobbyNavigator')
              }}
            />
            <FilterButtons filterDetails={filterDetails} />
          </>
        ) : null}
        {cashGamesListBanners && showBanners && <TinyCarousel tournamentBanners={cashGamesListBanners} />}
        <View style={styles.ListContainer}>
          {isFailed && isZoomFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={fetchData}
            />
          ) : (
            <>
              <GameList
                isLoading={isLoading && isZoomLoading}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isFetchingData || isLoading}
                list={filteredList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                showEmptyFooter={gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                keyExtractor={keyExtractor}
              />
            </>
          )}
        </View>
      </CustomImageBackground>
      <ZoomModalBuyIn
        ref={zoomGameBuyIn}
        onPress={onPressBuyIn}
        handleBuyInModal={handleBuyInModal}
        isLoading={isTableLoading}
      />
    </View>
  )
})
