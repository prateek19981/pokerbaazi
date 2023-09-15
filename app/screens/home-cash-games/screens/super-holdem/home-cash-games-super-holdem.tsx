import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameList, FilterButtonsNew, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader } from '@components'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { GameLobbyUtils, images, TRACK_EVENTS } from '@utils'
import { GAME_LIST_TYPE, SUPER_HOLDEM_FILTERS } from '@constants'

import { AOFModalBuyIn, LobbyBuyInModal } from '../../components'
import { HomeCashGamesSortModal } from '../../../home-cash-games-sort-modal/home-cash-games-sort-modal'

import { makeStyles } from './home-cash-games-super-holdem.styles'
import { Portal } from '@gorhom/portal'
import { config } from '@config'
import {
  CARD_HEIGHT,
  CARD_HEIGHT_WITH_FOOTER,
} from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

export interface HomeCashGamesSuperHoldemProps {
  route: any
}

export const linearGradientPropsSuperHoldem = {
  colors: [colors.palette.orange15, colors.palette.orange2C],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 },
}

export const HomeCashGamesSuperHoldem: FunctionComponent<HomeCashGamesSuperHoldemProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { isLoading, isFailed, superHoldemGameList, superHoldemFilterDetails, isFilterModalVisible } = store.HomeCashGamesGroupsStore
  const { route } = props
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails
  const { isCashGameFeaturesEnabled } = store.AppStaticConfigStore
  const estimatedItemSize = isCashGameFeaturesEnabled ? CARD_HEIGHT_WITH_FOOTER : CARD_HEIGHT

  const listBanners = store?.AppConfigStore?.cashGamesList

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.SUPER_HOLDEM, '')
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.SUPER_HOLDEM, '')
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(true, store, GAME_LIST_TYPE.SUPER_HOLDEM)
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
      await GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.SUPER_HOLDEM)
      setFetchingData(false)
    }) ()
  }, [])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const onHelpPress = useRef(() => {
    navigation.navigate('BrowserView', { uri: config.SUPER_HOLDEM_FAQ, showHeader: true, title: 'Super Holdem' })
  }).current

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
      <IconHeader icon="header-question"
        color={colors.palette.white}
        size={24}
        style={[styles.TableRoundButton, styles.IconMore]}
        onPress={onHelpPress}
      />
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={'Super Holdem'}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
        isLinearGradient={true}
        linearGradientProps={linearGradientPropsSuperHoldem}
      />
      <FilterButtonsNew
        filters={SUPER_HOLDEM_FILTERS}
        filterDetails={superHoldemFilterDetails}
        onViewAllFiltersPress={onViewAllFiltersPress}
        eventName={TRACK_EVENTS.SUPER_HOLDEM_FILTER_APPLIED}
        mainFilterTitle={'Sort'}
      />
      <View style={styles.ListContainer}>
        {
          isFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={() => GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.SUPER_HOLDEM)}
            />
          ) : (
            <CashGameList
              isLoading={isFetchingData || isLoading}
              isRefreshing={isRefreshing}
              list={superHoldemGameList}
              onRefresh={onRefresh}
              onItemPress={onPress}
              onLongPress={onLongPress}
              showEmptyFooter={false}
              gameListType={GAME_LIST_TYPE.SUPER_HOLDEM}
              openTablesConfigIds={store.PokerTables.openTablesConfigIds}
              filterDetails={superHoldemFilterDetails}
              banners={(listBanners && showBanners) ? listBanners : null}
              estimatedItemSize={estimatedItemSize}
            />
          )
        }
      </View>
      <HomeCashGamesSortModal filterDetails={superHoldemFilterDetails} isVisible={isFilterModalVisible} onModalClose={onHideAllFilters} />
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
