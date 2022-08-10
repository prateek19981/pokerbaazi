import React, { FunctionComponent, useCallback, useState } from 'react'
import { Animated, FlatList, Text, View } from 'react-native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { countOccurrences, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { makeStyles } from './flash-game-list-compact.styles'
import { CashGameListItem } from '../../cash-games/cash-game-list-item/cash-game-list-item'
import { CustomScrollBar } from '../../../custom-scroll-bar'
import FlashIcon from './assets/flash.svg'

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
      <Text style={styles.FlashIconText}>Try Flash</Text>
    </View>
  )
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const indicator = new Animated.Value(0)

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

  const { zoomList } = store.HomeCashGamesGroupsStore
  const { openTablesConfigIds } = store.PokerTables
  const { zoomGameConfig } = store.AppStaticConfigStore

  const flashGameList = zoomList.filter(item => item.listType === GAME_LIST_TYPE.ZOOM_GAME)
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

  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(0)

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
        <Text style={styles.SectionMainTitle}>⚡ Fold & switch to new table instantly</Text>
        {/* <Text style={styles.SectionSubTitle}>Fold & switch to new table instantly</Text> */}
      </View>
      <View style={styles.SectionBannerContainer}>
        <AnimatedFlatList
          horizontal={true}
          keyExtractor={(item, index) => (`FLASH-${String(index)}`)}
          contentContainerStyle={styles.FlashScrollableView}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          scrollEnabled={flashGameList?.length > 1}
          onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth(width) })}
          onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth(width))}
          scrollEventThrottle={16}
          onScroll={showCustomScrollbar && Animated.event(
            [{ nativeEvent: { contentOffset: { x: indicator } } }],
            {
              useNativeDriver: true
            }
          )}
          data={flashGameList}
          renderItem={renderFlashItem}
          ListHeaderComponent={<HeaderComponent styles={styles}/>}
        />
        { showCustomScrollbar && (
          <CustomScrollBar
            indicator={indicator}
            visibleWidth={visibleWidth || 0}
            wholeWidth={wholeWidth || 1}
            containerWidth={50}
            indicatorWidth={15}
          />
        )}
      </View>
    </View>
  )
})
