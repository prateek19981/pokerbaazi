import React, { FunctionComponent, JSX, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameList, FilterButtonsNew, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader } from '@components'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { delay, GameLobbyUtils, images, TRACK_EVENTS } from '@utils'
import { BOMB_POT_FILTERS, GAME_LIST_TYPE } from '@constants'
import { HomeCashGamesSortModal } from '../../../home-cash-games-sort-modal/home-cash-games-sort-modal'

import { makeStyles } from './home-cash-games-bomb-pot.styles'
import { config } from '@config'
import { CARD_HEIGHT } from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

export interface HomeCashGamesAofProps {
  route?: RouteParamsType
}

export const HomeCashGamesBombPot: FunctionComponent<HomeCashGamesAofProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { isLoading, isFailed, bombPotGameList, bombPotFilterDetails, isFilterModalVisible } = store.HomeCashGamesGroupsStore
  const { route } = props
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const showBanners = store.AppStaticConfigStore.bombPotConfig?.showBanners && !store.AppStaticConfigStore.playStoreHideDetails

  const listBanners = store?.AppConfigStore?.bombPotList

  const onPress = useRef((item: CashGameGroupType): void => {
    GameLobbyUtils.onCashItemPress(item, GAME_LIST_TYPE.BOMB_POT)
  }).current

  const onRefresh = async (): Promise<void> => {
    setRefreshing(true)
    await GameLobbyUtils.fetchCashListing(GAME_LIST_TYPE.BOMB_POT, true)
    setRefreshing(false)
  }

  const onViewAllFiltersPress = useRef((): void => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef((): void => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(false)
  }).current

  const onBackButtonPress = (): void => {
    GameLobbyUtils.onBackButtonPress(goBackRoute, goBackRouteParams)
  }

  const onHelpPress = useRef(() => {
    navigation.navigate('BrowserView', { uri: config.AOF_FAQ, showHeader: false })
  }).current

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
    (async (): Promise<void> => {
      await delay(300)
      await GameLobbyUtils.fetchCashListing(GAME_LIST_TYPE.BOMB_POT, false)
      setFetchingData(false)
    })()
  }, [])

  useEffect(() => (): void => {
    store.HomeCashGamesGroupsStore.clearList()
  }, [])

  const getRightComponent = (): JSX.Element => (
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
        title={'Bomb Pot'}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
      />
      <FilterButtonsNew
        filters={BOMB_POT_FILTERS}
        filterDetails={bombPotFilterDetails}
        onViewAllFiltersPress={onViewAllFiltersPress}
        eventName={TRACK_EVENTS.BOMB_POT_FILTER_APPLIED}
        mainFilterTitle={'Sort'}
      />
      <View style={styles.ListContainer}>
        {
          isFailed
            ? (
              <GenericErrorLottie
                detail={translate('emptyStateMessages.noInternetAvailable')}
                actionText={translate('emptyStateMessages.actionTextTryAgain')}
                lottieSource={images.image_no_internet}
                isLottie={false}
                isImage={true}
                onPress={() => GameLobbyUtils.fetchCashListing(GAME_LIST_TYPE.BOMB_POT, false)}
              />
            )
            : (
              <CashGameList
                isLoading={isFetchingData || isLoading}
                isRefreshing={isRefreshing}
                list={bombPotGameList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                onLongPress={onPress}
                showEmptyFooter={false}
                gameListType={GAME_LIST_TYPE.BOMB_POT}
                openTablesConfigIds={store.PokerTables.openTablesConfigIds}
                banners={(listBanners && showBanners) ? listBanners : null}
                estimatedItemSize={CARD_HEIGHT}
              />
            )
        }
      </View>
      <HomeCashGamesSortModal filterDetails={bombPotFilterDetails} isVisible={isFilterModalVisible} onModalClose={onHideAllFilters} />
    </View>
  )
})
