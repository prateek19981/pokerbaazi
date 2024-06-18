import React, { memo, useCallback, useEffect, useRef } from 'react'
import { TextStyle, View } from 'react-native'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { CustomFastText, CustomImage, CustomReanimatedFastText } from '@components'
import { translate } from '@translate'
import { getImage } from '@assets'
import { styles } from './ofp-game-stats-info.styles'
import { BottomSheetFlatListMethods } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetScrollable/types'
import Reanimated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { colors } from '@theme'

export enum StatKeysType {
  RPH = "rph",
  FANTASY = "fantasy",
  REFANTASY = "refantasy",
  FOUL = "foul",
  ENTERING_QQ = "enteringQQ",
  ENTERING_KK = "enteringKK",
  ENTERING_AA = "enteringAA",
  ENTERING_TOK = "enteringTOK",
}

interface IStatsItem {
  infoHeader: string
  infoMessage: string
  statKey: StatKeysType
}

const STATS_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.rphHeader',
    infoMessage: 'pokerShots.rphMessage',
    statKey: StatKeysType.RPH
  },
  {
    infoHeader: 'pokerShots.fantasyHeader',
    infoMessage: 'pokerShots.fantasyMessage',
    statKey: StatKeysType.FANTASY
  },
  {
    infoHeader: 'pokerShots.refantasyHeader',
    infoMessage: 'pokerShots.refantasyMessage',
    statKey: StatKeysType.REFANTASY
  },
  {
    infoHeader: 'pokerShots.foulHeader',
    infoMessage: 'pokerShots.foulMessage',
    statKey: StatKeysType.FOUL
  },
  {
    infoHeader: 'pokerShots.enteringQQHeader',
    infoMessage: 'pokerShots.enteringQQMessage',
    statKey: StatKeysType.ENTERING_QQ
  },
  {
    infoHeader: 'pokerShots.enteringKKHeader',
    infoMessage: 'pokerShots.enteringKKMessage',
    statKey: StatKeysType.ENTERING_KK
  },
  {
    infoHeader: 'pokerShots.enteringAAHeader',
    infoMessage: 'pokerShots.enteringAAMessage',
    statKey: StatKeysType.ENTERING_AA
  },
  {
    infoHeader: 'pokerShots.enteringTOKHeader',
    infoMessage: 'pokerShots.enteringTOKMessage',
    statKey: StatKeysType.ENTERING_TOK
  }
]

const SCROLL_DELAY = 400

interface IStatRow {
  statItem: IStatsItem
  index: number
  statKey: StatKeysType
}

const StatRow = memo((props: IStatRow) => {
  const { statItem, index, statKey } = props
  const isLast = STATS_DATA.length - 1 === index

  const header = translate(statItem.infoHeader)
  const message = translate(statItem.infoMessage).replaceAll('**', '')

  const animate = useSharedValue(0, true)

  const animatedHeaderStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animate.value, [0, 1], [colors.noteHeadingTextColor, colors.palette.lightBlue])
    const translateX = interpolate(animate.value, [0, 1], [0, 20])
    return {
      color,
      transform: [{ translateX }]
    } as TextStyle
  }, [])

  const animatedMessageStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animate.value, [0, 1], [colors.noteTextColor, colors.palette.lightBlue])
    const translateX = interpolate(animate.value, [0, 1], [0, 20])
    return {
      color,
      transform: [{ translateX }]
    } as TextStyle
  }, [])

  useEffect(() => {
    animate.value = 0
    if (statKey === statItem.statKey) {
      animate.value = withDelay(SCROLL_DELAY * 1.8, withTiming(1, { duration: 250 }, () => {
        animate.value = withTiming(0, { duration: 250 })
      }))
    }
  }, [])

  return (
    <Reanimated.View style={[styles.InfoContainer, !isLast && styles.InfoContainerSeparator]}>
      <CustomReanimatedFastText style={[styles.InfoHeader, animatedHeaderStyle]}>{header}</CustomReanimatedFastText>
      <CustomReanimatedFastText style={[styles.InfoMessage, animatedMessageStyle]}>{message}</CustomReanimatedFastText>
    </Reanimated.View>
  )
})

interface IOFPGameStatsInfoProps {
  statKey: StatKeysType
}

const StatsHeaderComponent = () => (
  <View style={styles.HeaderContainer}>
    <CustomFastText style={styles.StatsHeader}>OFP Stats Dictionary</CustomFastText>
    <CustomImage source={getImage('stats_graph_filled_green')} style={styles.StatsImage} />
  </View>
)

export const OFPGameStatsInfo = memo((props: IOFPGameStatsInfoProps) => {
  const { statKey } = props

  const scrollRef = useRef<BottomSheetFlatListMethods>(null)
  const timeoutRef = useRef(null)

  const renderItem = useCallback(({ item, index }) => {
    return <StatRow statKey={statKey} index={index} statItem={item} />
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
    <BottomSheetFlatList
      ref={scrollRef}
      data={STATS_DATA}
      renderItem={renderItem}
      contentContainerStyle={styles.ContentContainer}
      ListHeaderComponent={StatsHeaderComponent}
      onScrollToIndexFailed={onScrollToIndexFailed}
    />
  )
})
