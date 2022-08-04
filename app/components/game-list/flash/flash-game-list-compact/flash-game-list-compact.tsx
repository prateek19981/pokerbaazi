import React, { FunctionComponent, useCallback, useState } from 'react'
import { Animated, FlatList, View } from 'react-native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { countOccurrences } from '@utils'

import { makeStyles } from './flash-game-list-compact.styles'
import { CashGameListItem } from '../../cash-games/cash-game-list-item/cash-game-list-item'
import { CustomScrollBar } from '../../../custom-scroll-bar'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  onPress: FunctionType
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const indicator = new Animated.Value(0)

export const FlashGameListCompact: FunctionComponent<SngListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    showCustomScrollbar = true,
    onPress
  } = props

  const { zoomList, filterDetails } = store.HomeCashGamesGroupsStore
  const { openTablesConfigIds } = store.PokerTables

  const flashGameList = zoomList.filter(item => item.listType === GAME_LIST_TYPE.ZOOM_GAME)
  flashGameList.sort((flashItem1, flashItem2) => flashItem2.playersCount - flashItem1.playersCount)

  const renderFlashItem = useCallback(({ item: flashItem }) => {
    return (
      <CashGameListItem
        item={flashItem}
        isPlaceholder={!!flashItem.isPlaceholder}
        onPress={onPress}
        activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, flashItem.configId) : 0}
      />
    )
  }, [flashGameList])

  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(0)

  if (!flashGameList.length || flashGameList.length === 1 || filterDetails?.flash)
    return null

  return (
    <View style={styles.SectionBannerContainer}>
      <AnimatedFlatList
        horizontal={true}
        keyExtractor={(item, index) => (`SIT_AND_GO-${String(index)}`)}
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
  )
})
