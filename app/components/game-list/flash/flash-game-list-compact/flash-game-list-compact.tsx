import React, { FunctionComponent, useCallback } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { countOccurrences, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { CashGameListItem } from '../../cash-games/cash-game-list-item/cash-game-list-item'
import FlashIcon from './assets/flash.svg'
import { CustomHorizontalList } from '../../../custom-horizontal-list'
import { CustomText } from '../../../custom-native-components'

import { makeStyles } from './flash-game-list-compact.styles'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  onPress: FunctionType
  filterDetails: any
  gameListType: GAME_LIST_TYPE
}

const HeaderComponent = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.FlashIconContainer}>
      <FlashIcon style={styles.FlashIcon} width={30} height={30} />
      <CustomText style={styles.FlashIconText}>Try FAST</CustomText>
    </View>
  )
}

export const FlashGameListCompact: FunctionComponent<SngListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    showCustomScrollbar = true,
    onPress,
    filterDetails,
    gameListType
  } = props

  const { flashList } = store.HomeCashGamesGroupsStore
  const { openTablesConfigIds } = store.PokerTables
  const { zoomGameConfig } = store.AppStaticConfigStore

  const flashGameList = flashList.filter(item => item.listType === GAME_LIST_TYPE.ZOOM_GAME)
  flashGameList.sort((flashItem1, flashItem2) => flashItem2.playersCount - flashItem1.playersCount)

  const onFlashItemPress = (flashItem) => {
    onPress(flashItem)
    trackCustomEventFirebase(TRACK_EVENTS.FLASH_COMPACT_LIST_ITEM_CLICKED, store.AuthStore,
      {
        screenName: store.NavigationState.currentRouteName || "",
        bigBlind: flashItem?.bigBlind || 0,
        smallBlind: flashItem?.smallBlind || 0,
        playersCount: flashItem?.playersCount || 0,
        coinTypeId: flashItem?.coinTypeId || 0,
        gameId: flashItem?.gameId || 0
      }
    )
  }

  const renderFlashItem = useCallback(({ item: flashItem }) => {
    return (
      <CashGameListItem
        item={flashItem}
        isPlaceholder={!!flashItem.isPlaceholder}
        onPress={() => onFlashItemPress(flashItem)}
        activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, flashItem.configId) : 0}
      />
    )
  }, [flashGameList])

  if (!zoomGameConfig?.zoomGameEnabled || !flashGameList.length || flashGameList.length === 1 || filterDetails?.flash)
    return null

  if (
    (gameListType === GAME_LIST_TYPE.CASH_GAME && !zoomGameConfig?.showCarouselOnCashListing) ||
    (gameListType === GAME_LIST_TYPE.PRACTICE_GAME && !zoomGameConfig?.showCarouselOnPracticeListing)
  ) {
    return null
  }

  return (
    <View style={styles.SectionContainer}>
      <View style={styles.SectionHeader}>
        <CustomText style={styles.SectionMainTitle}>⚡ Fold & switch to new table instantly</CustomText>
      </View>
      <CustomHorizontalList
        keyExtractor={(item, index) => (`FLASH-${String(index)}`)}
        containerStyle={styles.SectionBannerContainer}
        contentContainerStyle={styles.FlashScrollableView}
        scrollEnabled={flashGameList?.length > 1}
        data={flashGameList}
        renderItem={renderFlashItem}
        ListHeaderComponent={<HeaderComponent styles={styles}/>}
        showIndicator={showCustomScrollbar}
      />
    </View>
  )
})
