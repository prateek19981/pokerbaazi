import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { CommonActions, StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImageBackground,
  GenericErrorLottie,
  HeaderAddCashButton,
  IconHeader,
  ScreenHeader,
  TinyCarousel,
  Tooltip,
} from '@components'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { Device, images, trackCustomEvent, trackEventCleverTap } from '@utils'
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
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const { totalBalance } = store.CashierStore
  const showCustomPracticeGame = totalBalance < 10 && isCashGames
  const practiceGamesItem = showCustomPracticeGame && store.HomeCashGamesGroupsStore.getSingleItemByCoinTypeGameId(COIN_TYPE.PRACTICE, [GAME_ID.HOLD_EM])

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const cashGamesListBanners = store?.AppConfigStore?.cashGamesList

  const onPress = useRef((item) => {
    trackCustomEvent(
      store.AuthStore,
      item.coinType === COIN_TYPE.CASH
        ? translate(`trackingEventNames.cashStakeSelected`)
        : (
            isCashGames
              ? translate(`trackingEventNames.cashListingPracticeStakeSelected`)
              : translate(`trackingEventNames.practiceStakeSelected`)
          ),
      {
        ...item
      },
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

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity key={`key-${index}`} activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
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
        backgroundColor={colors.palette.white}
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
              onBackButtonPress={() => {
                navigation.dispatch((state) => (
                  CommonActions.reset({
                    ...state,
                    history: []
                  })))
                navigation.navigate('LobbyNavigator')
              }}
            />
            <FilterButtons filterDetails={filterDetails} />
          </>
          : null}
        {cashGamesListBanners && showBanners && <TinyCarousel tournamentBanners={cashGamesListBanners} from={translate(`trackingEventNames.cashGamesBannerClicked`)}/>}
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
