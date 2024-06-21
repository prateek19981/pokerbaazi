import React, { memo, useCallback, useEffect, useRef } from 'react'
import { View, ViewStyle } from 'react-native'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { CustomFastText } from '@components'
import { translate } from '@translate'
import { styles } from './ofp-game-stats-info.styles'
import { BottomSheetFlatListMethods } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetScrollable/types'
import Reanimated, { interpolateColor, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { colors } from '@theme'

export enum StatKeysType {
  HANDS = 'hands',
  RPH = "rph",
  FANTASY = "fantasy",
  REFANTASY = "refantasy",
  FOUL = "foul",
  ENTERING_FANTASY = "enteringFantasy",
}

interface IStatsItem {
  infoHeader: string
  infoMessage: string
  statKey: StatKeysType
}

const STATS_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.ofpHandsHeader',
    infoMessage: 'pokerShots.ofpHandsMessage',
    statKey: StatKeysType.HANDS
  },
  {
    infoHeader: 'pokerShots.ofpRphHeader',
    infoMessage: 'pokerShots.ofpRphMessage',
    statKey: StatKeysType.RPH
  },
  {
    infoHeader: 'pokerShots.ofpFantasyHeader',
    infoMessage: 'pokerShots.ofpFantasyMessage',
    statKey: StatKeysType.FANTASY
  },
  {
    infoHeader: 'pokerShots.ofpRefantasyHeader',
    infoMessage: 'pokerShots.ofpRefantasyMessage',
    statKey: StatKeysType.REFANTASY
  },
  {
    infoHeader: 'pokerShots.ofpFoulHeader',
    infoMessage: 'pokerShots.ofpFoulMessage',
    statKey: StatKeysType.FOUL
  },
  {
    infoHeader: 'pokerShots.ofpEnteringFantasyHeader',
    infoMessage: 'pokerShots.ofpEnteringFantasyMessage',
    statKey: StatKeysType.ENTERING_FANTASY
  }
]

const SCROLL_DELAY = 400

interface IStatRow {
  statItem: IStatsItem
  statKey: StatKeysType
}

const StatRow = memo((props: IStatRow) => {
  const { statItem, statKey } = props

  const header = translate(statItem.infoHeader)
  const message = translate(statItem.infoMessage).replaceAll('**', '')

  const animate = useSharedValue(0, true)

  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(animate.value, [0, 1], [colors.palette.transparent, colors.modalContentHighlightBackgroundColorV2])
    const borderColor = interpolateColor(animate.value, [0, 1], [colors.palette.transparent, colors.modalContentHighlightBorderColorV2])
    return { backgroundColor, borderColor } as ViewStyle
  }, [])

  useEffect(() => {
    animate.value = 0
    if (statKey === statItem.statKey) {
      animate.value = withDelay(SCROLL_DELAY * 1.8, withTiming(1, { duration: 500 }, () => {
        animate.value = withDelay(500, withTiming(0, { duration: 500 }))
      }))
    }
  }, [])

  return (
    <Reanimated.View style={[styles.InfoContainer, animatedContainerStyle]}>
      <CustomFastText style={styles.InfoHeader}>{header}</CustomFastText>
      <CustomFastText style={styles.InfoMessage}>{message}</CustomFastText>
    </Reanimated.View>
  )
})

interface IOFPGameStatsInfoProps {
  statKey: StatKeysType
}

const StatsHeaderComponent = () => (
  <View style={styles.HeaderContainer}>
    <CustomFastText style={styles.StatsHeader}>OFP Stats</CustomFastText>
  </View>
)

const StatsItemSeparator = () => (
  <View style={styles.InfoContainerSeparator}/>
)

export const OFPGameStatsInfo = memo((props: IOFPGameStatsInfoProps) => {
  const { statKey } = props

  const scrollRef = useRef<BottomSheetFlatListMethods>(null)
  const timeoutRef = useRef(null)

  const renderItem = useCallback(({ item }) => {
    return <StatRow statKey={statKey} statItem={item} />
  }, [])

  const onScrollToIndexFailed = useRef(() => {
    scrollRef.current?.scrollToOffset({ offset: 0, animated: true })
    setTimeout(() => scrollRef.current?.scrollToIndex({ index: 0 }), 100)
  }).current

  const scrollSheet = useRef(() => {
    const statIndex = STATS_DATA.findIndex((stat: IStatsItem) => stat.statKey === statKey) || 0
    scrollRef.current?.scrollToIndex({ index: statIndex, animated: true })
  }).current

  const clearScrollTimeout = useRef(() => {
    if (timeoutRef.current) { clearTimeout(timeoutRef.current) }
  }).current

  useEffect(() => {
    clearScrollTimeout()
    timeoutRef.current = setTimeout(scrollSheet, SCROLL_DELAY)
    return clearScrollTimeout
  }, [])

  return (
    <View style={styles.ParentContainer}>
      <StatsHeaderComponent />
      <BottomSheetFlatList
        ref={scrollRef}
        data={STATS_DATA}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.Container}
        contentContainerStyle={styles.ContentContainer}
        onScrollToIndexFailed={onScrollToIndexFailed}
        ItemSeparatorComponent={StatsItemSeparator}
      />
    </View>
  )
})
