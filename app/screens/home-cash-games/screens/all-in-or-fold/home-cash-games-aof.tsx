import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameList, FilterButtonsNew, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader } from '@components'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { GameLobbyUtils, images, TRACK_EVENTS } from '@utils'
import { AOF_FILTERS, GAME_LIST_TYPE } from '@constants'

import { AOFModalBuyIn, LobbyBuyInModal } from '../../components'
import { HomeCashGamesSortModal } from '../../../home-cash-games-sort-modal/home-cash-games-sort-modal'

import { makeStyles } from './home-cash-games-aof.styles'
import { AOF_SVG_HEIGHT } from '../../../../components/game-list/all-in-or-fold/aof-game-list-item/aof-game-list-item.styles'
import { Portal } from '@gorhom/portal'
import { config } from '@config'

export interface HomeCashGamesAofProps {
  route: any
}

export const linearGradientPropsAof = {
  colors: [colors.palette.redA80, colors.palette.blue04],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
}

export const HomeCashGamesAof: FunctionComponent<HomeCashGamesAofProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { isLoading, isFailed, aofGameList, aofFilterDetails, isFilterModalVisible } = store.HomeCashGamesGroupsStore
  const { route } = props
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails

  const listBanners = store?.AppConfigStore?.allinOrFoldList

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.All_IN_OR_FOLD, '')
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.All_IN_OR_FOLD, '')
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(true, store, GAME_LIST_TYPE.All_IN_OR_FOLD)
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
      await GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.All_IN_OR_FOLD)
      setFetchingData(false)
    }) ()
  }, [])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const onHelpPress = useRef(() => {
    navigation.navigate('BrowserView', { uri: config.AOF_FAQ, showHeader: false })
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
        title={'All In Or Fold'}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
        isLinearGradient={true}
        linearGradientProps={linearGradientPropsAof}
      />
      <FilterButtonsNew
        filters={AOF_FILTERS}
        filterDetails={aofFilterDetails}
        onViewAllFiltersPress={onViewAllFiltersPress}
        eventName={TRACK_EVENTS.ALLIN_OR_FOLD_FILTER_APPLIED}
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
              onPress={() => GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.All_IN_OR_FOLD)}
            />
          ) : (
            <CashGameList
              isLoading={isFetchingData || isLoading}
              isRefreshing={isRefreshing}
              list={aofGameList}
              onRefresh={onRefresh}
              onItemPress={onPress}
              onLongPress={onLongPress}
              showEmptyFooter={false}
              gameListType={GAME_LIST_TYPE.All_IN_OR_FOLD}
              openTablesConfigIds={store.PokerTables.openTablesConfigIds}
              filterDetails={aofFilterDetails}
              banners={(listBanners && showBanners) ? listBanners : null}
              estimatedItemSize={AOF_SVG_HEIGHT}
            />
          )
        }
      </View>
      <HomeCashGamesSortModal filterDetails={aofFilterDetails} isVisible={isFilterModalVisible} onModalClose={onHideAllFilters} />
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
