import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Portal } from '@gorhom/portal'

import {
  CashGameList,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  FilterButtonsNew,
  GenericErrorLottie,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ScreenHeader,
  Tooltip,
} from '@components'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { Device, GameLobbyUtils, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { CASH_GAME_FILTERS, GAME_LIST_TYPE, LEADERBOARD_TABS } from '@constants'

import { AOFModalBuyIn, LobbyBuyInModal } from '../../components'
import { HomeCashGamesSortModal } from '../../../home-cash-games-sort-modal/home-cash-games-sort-modal'

import { makeStyles } from './home-cash-games.styles'
import {
  CARD_HEIGHT,
  CARD_HEIGHT_WITH_FOOTER,
} from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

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
    navigateTo: 'CashLeaderboards',
    navigationParams: {
      screen: 'Cash',
      goBackRoute: 'HomeCashGames',
      listType: LEADERBOARD_TABS.cashGames.name,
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

  const { isLoading, isFailed, cashGameList, filterDetails: cashFilterDetails, isFilterModalVisible } = store.HomeCashGamesGroupsStore
  const { route } = props
  const gameListType = route?.params?.gameListType || GAME_LIST_TYPE.CASH_GAME
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME

  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails
  const { isCashGameFeaturesEnabled } = store.AppStaticConfigStore
  const estimatedItemSize = isCashGameFeaturesEnabled ? CARD_HEIGHT_WITH_FOOTER : CARD_HEIGHT

  const listBanners = isCashGames
    ? store?.AppConfigStore?.cashGamesList
    : store?.AppConfigStore?.freeRollList

  const funBanners = store?.AppConfigStore?.homeBanners.homeFunFormats

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, buyInModalRef, aofModalRef, gameListType, '')
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, buyInModalRef, aofModalRef, gameListType, '')
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(true, store, gameListType)
    setRefreshing(false)
  }

  const onViewAllFiltersPress = useRef(() => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(false)
  }).current

  const onBackButtonPress = () => {
    GameLobbyUtils.onBackButtonPress(goBackRoute, goBackRouteParams, navigation)
  }

  useEffect(() => {
    if (!isFocused) {
      buyInModalRef.current?.hide(false)
    }
  }, [isFocused])

  useEffect(() => {
    if (!(store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable')) {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    (async () => {
      await GameLobbyUtils.fetchCashListing(false, store, gameListType)
      setFetchingData(false)
    }) ()
  }, [store.isLobbyConnected, gameListType])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }
  }, [route?.params])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
          <Icon style={styles.IconStyle} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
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
        {
          isCashGames ? (
            <>
              <ScreenHeader
                rightComponent={getRightComponent()}
                title={customProps.title}
                showTitleDropDown
                onBackButtonPress={onBackButtonPress}
              />
              <FilterButtonsNew
                filters={CASH_GAME_FILTERS}
                filterDetails={cashFilterDetails}
                onViewAllFiltersPress={onViewAllFiltersPress}
                eventName={TRACK_EVENTS.CASH_FILTER_APPLIED}
                mainFilterTitle={'Sort'}
              />
            </>
          ) : null
        }
        <View style={styles.ListContainer}>
          {
            isFailed ? (
              <GenericErrorLottie
                detail={translate(`emptyStateMessages.noInternetAvailable`)}
                actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                lottieSource={images['image_no_internet']}
                isLottie={false}
                isImage={true}
                onPress={() => GameLobbyUtils.fetchCashListing(false, store, gameListType)}
              />
            ) : (
              <CashGameList
                isLoading={isFetchingData || isLoading}
                isRefreshing={isRefreshing}
                list={cashGameList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                onLongPress={onLongPress}
                showEmptyFooter={gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                gameListType={gameListType}
                openTablesConfigIds={store.PokerTables.openTablesConfigIds}
                filterDetails={cashFilterDetails}
                banners={(listBanners && showBanners) ? listBanners : null}
                funBanners={funBanners}
                estimatedItemSize={estimatedItemSize}
              />
            )
          }
        </View>
        <HomeCashGamesSortModal filterDetails={cashFilterDetails} isVisible={isFilterModalVisible} onModalClose={onHideAllFilters} />
      </CustomImageBackground>
      <Portal hostName={'LobbyBuyinModals'}>
        {!isFetchingData
          ? <>
              <LobbyBuyInModal ref={buyInModalRef} />
              <AOFModalBuyIn ref={aofModalRef} />
            </>
          : null
        }
      </Portal>
    </View>
  )
})
