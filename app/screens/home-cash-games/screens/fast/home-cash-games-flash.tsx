import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameList, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader } from '@components'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { GameLobbyUtils, images } from '@utils'
import { GAME_LIST_TYPE } from '@constants'

import { AOFModalBuyIn, LobbyBuyInModal } from '../../components'

import { makeStyles } from './home-cash-games-flash.styles'
import { CARD_HEIGHT_WITH_FOOTER_FLASH } from '../../../../components/game-list/flash/flash-game-list-item/flash-game-list-item.styles'
import { Portal } from '@gorhom/portal'
import { config } from '@config'

export interface HomeCashGamesFlashProps {
  route: any
}

export const linearGradientPropsFlash = {
  colors: [colors.palette.green2D, colors.palette.green2FC],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 },
}

export const HomeCashGamesFlash: FunctionComponent<HomeCashGamesFlashProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { isLoading, isFailed, flashGameList } = store.HomeCashGamesGroupsStore
  const { route } = props
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails

  const listBanners = store?.AppConfigStore?.cashGamesList

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.ZOOM_GAME, '')
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, buyInModalRef, aofModalRef, GAME_LIST_TYPE.ZOOM_GAME, '')
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(true, store, GAME_LIST_TYPE.ZOOM_GAME)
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
      await GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.ZOOM_GAME)
      setFetchingData(false)
    }) ()
  }, [])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const onHelpPress = useRef(() => {
    navigation.navigate('BrowserView', { uri: config.FAST_FAQ, showHeader: false })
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
        title={'⚡ FAST'}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
        isLinearGradient={true}
        linearGradientProps={linearGradientPropsFlash}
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
              onPress={() => GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.ZOOM_GAME)}
            />
          ) : (
            <CashGameList
              isLoading={isFetchingData || isLoading}
              isRefreshing={isRefreshing}
              list={flashGameList}
              onRefresh={onRefresh}
              onItemPress={onPress}
              onLongPress={onLongPress}
              showEmptyFooter={false}
              gameListType={GAME_LIST_TYPE.ZOOM_GAME}
              openTablesConfigIds={store.PokerTables.openTablesConfigIds}
              banners={(listBanners && showBanners) ? listBanners : null}
              estimatedItemSize={CARD_HEIGHT_WITH_FOOTER_FLASH}
            />
          )
        }
      </View>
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
