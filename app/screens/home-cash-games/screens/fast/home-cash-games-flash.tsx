import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameList, GenericErrorLottie, HeaderAddCashButton, ScreenHeader } from '@components'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { delay, GameLobbyUtils, images } from '@utils'
import { GAME_LIST_TYPE } from '@constants'

import { makeStyles } from './home-cash-games-flash.styles'
import {
  CARD_HEIGHT,
  CARD_HEIGHT_WITH_FOOTER,
} from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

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

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails
  const { isCashGameFeaturesEnabled } = store.AppStaticConfigStore
  const estimatedItemSize = isCashGameFeaturesEnabled ? CARD_HEIGHT_WITH_FOOTER : CARD_HEIGHT

  const listBanners = store?.AppConfigStore?.cashGamesList

  const onPress = useRef((item) => {
    GameLobbyUtils.onCashItemPress(item, navigation, store, GAME_LIST_TYPE.ZOOM_GAME, '')
  }).current

  const onLongPress = useRef((item) => {
    GameLobbyUtils.onCashItemLongPress(item, navigation, store, GAME_LIST_TYPE.ZOOM_GAME, '')
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(true, store, GAME_LIST_TYPE.ZOOM_GAME)
    setRefreshing(false)
  }

  const onBackButtonPress = () => {
    GameLobbyUtils.onBackButtonPress(goBackRoute, goBackRouteParams, navigation)
  }

  useEffect(() => {
    if (!isFocused) {
      store.BuyinModalStore.setBuyInModalData(null)
      store.BuyinModalStore.setAofModalData(null)
    }
  }, [isFocused])

  useEffect(() => {
    if (!(store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable')) {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    (async () => {
      await delay(300)
      await GameLobbyUtils.fetchCashListing(false, store, GAME_LIST_TYPE.ZOOM_GAME)
      setFetchingData(false)
    }) ()
  }, [])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={'🚀 Switch'}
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
              estimatedItemSize={estimatedItemSize}
            />
          )
        }
      </View>
    </View>
  )
})
