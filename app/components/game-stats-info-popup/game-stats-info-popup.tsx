import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { BottomSheetFlatListMethods } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetScrollable/types'
import { StoreRef } from '@models'
import { SHOTS_GAME_STATS_GAME_TYPE } from '@services'
import { colors, darkColors, pokerTableLightColors } from '@theme'
import { translate } from '@translate'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { View, ViewStyle } from 'react-native'
import Reanimated, { interpolateColor, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { CustomFastText } from '../custom-native-components'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import {
  AOF_STATS_DATA,
  CASH_STATS_DATA,
  IOFPGameStatsInfoProps,
  IStatRow,
  IStatsHeader,
  IStatsItem,
  IStatsListHeader,
  OFP_STATS_DATA,
  SCROLL_DELAY,
  StatKeysType
} from './game-stats-info-popup.props'
import { makeStyles } from './game-stats-info-popup.styles'

const getBottomSheetData = (isDark: boolean = true): BottomSheetDialogProps => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return {
    header: '',
    message: '',
    children: null,
    enableDynamicSizing: false,
    snapPoints: [500],
    handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
    backgroundStyle: styles.BottomSheetBackgroundStyle,
    animationConfigs: { duration: 300 },
    containerStyle: styles.BottomSheetContainerStyle,
    handleComponent: null
  } as BottomSheetDialogProps
}

const StatRow = memo((props: IStatRow) => {
  const { statItem, statKey, shouldTranslate = true, isDark = true } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  const header = shouldTranslate ? translate(statItem.infoHeader) : statItem.infoHeader
  const message = shouldTranslate ? translate(statItem.infoMessage).replaceAll('**', '') : statItem.infoMessage.replaceAll('**', '')

  const animate = useSharedValue(0, true)

  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      animate.value,
      [0, 1],
      [colors.palette.transparent, styleColors.sideDrawerContentHighlightBackgroundColorV2]
    )
    const borderColor = interpolateColor(animate.value, [0, 1], [colors.palette.transparent, styleColors.sideDrawerContentHighlightBorderColorV2])
    return { backgroundColor, borderColor } as ViewStyle
  }, [isDark])

  useEffect(() => {
    animate.value = 0
    if (statKey === statItem.statKey) {
      animate.value = withDelay(
        SCROLL_DELAY * 1.8,
        withTiming(1, { duration: 300 }, () => {
          animate.value = withDelay(300, withTiming(0, { duration: 300 }))
        })
      )
    }
  }, [])

  return (
    <Reanimated.View style={[styles.InfoContainer, animatedContainerStyle]}>
      <CustomFastText style={styles.InfoHeader}>{header}</CustomFastText>
      <CustomFastText style={styles.InfoMessage}>{message}</CustomFastText>
    </Reanimated.View>
  )
})

const StatsHeaderComponent: FC<IStatsHeader> = (props) => {
  const { isDark = true, headerText = '' } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return (
    <View style={styles.HeaderContainer}>
      <CustomFastText style={styles.StatsHeader}>{headerText}</CustomFastText>
    </View>
  )
}

const StatsListHeaderComponent: FC<IStatsListHeader> = (props) => {
  const { isDark = true, listHeaderText = '' } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  if (!listHeaderText) {
    return null
  }
  return (
    <View style={styles.ListHeaderContainer}>
      <CustomFastText style={styles.StatsListHeaderText}>{listHeaderText}</CustomFastText>
    </View>
  )
}

const StatsItemSeparator: FC<{ isDark?: boolean }> = ({ isDark = true }) => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return <View style={styles.InfoContainerSeparator} />
}

const getHeaderText = (gameType?: SHOTS_GAME_STATS_GAME_TYPE): string => {
  switch (gameType) {
    case SHOTS_GAME_STATS_GAME_TYPE.OFP:
      return 'OFP Stats'
    case SHOTS_GAME_STATS_GAME_TYPE.BBC:
      return 'Bad Beat Counter'
    case SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD:
      return 'All-in or Fold Stats'
    default:
      return 'Stats'
  }
}

const GameStatsInfoPopup = memo((props: IOFPGameStatsInfoProps) => {
  const {
    statKey,
    gameType,
    statsData = null,
    shouldTranslate = true,
    isDark = true,
    headerText = '',
    listHeaderText = ''
  } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  const scrollRef = useRef<BottomSheetFlatListMethods>(null)
  const timeoutRef = useRef<Timeout>(null)

  const STATS_DATA: IStatsItem[] = useMemo(() => {
    if (statsData?.length) {
      return statsData
    }
    switch (gameType) {
      case SHOTS_GAME_STATS_GAME_TYPE.OFP:
        return OFP_STATS_DATA
      case SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD:
        return AOF_STATS_DATA
      default:
        return CASH_STATS_DATA
    }
  }, [gameType, statsData])

  const renderItem = useCallback(({ item }) => <StatRow statKey={statKey} statItem={item} shouldTranslate={shouldTranslate} isDark={isDark} />, [statKey, shouldTranslate, isDark])

  const onScrollToIndexFailed = useRef(() => {
    scrollRef.current?.scrollToOffset({ offset: 0, animated: true })
    setTimeout(() => scrollRef.current?.scrollToIndex({ index: 0 }), 100)
  }).current

  const scrollSheet = useCallback(() => {
    const statIndex = STATS_DATA.findIndex((stat: IStatsItem) => stat.statKey === statKey) || 0
    scrollRef.current?.scrollToIndex({ index: statIndex, animated: true })
  }, [STATS_DATA, statKey])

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
      <StatsHeaderComponent headerText={headerText || getHeaderText(gameType)} isDark={isDark} />
      <View style={styles.Container}>
        <StatsListHeaderComponent listHeaderText={listHeaderText} isDark={isDark} />
        <BottomSheetFlatList
          ref={scrollRef}
          data={STATS_DATA}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ContentContainer}
          onScrollToIndexFailed={onScrollToIndexFailed}
          ItemSeparatorComponent={<StatsItemSeparator isDark={isDark}/> as any}
          scrollEnabled={true}
        />
      </View>
    </View>
  )
})

export const onPressStatsInfo = (statKey: StatKeysType, gameType?: SHOTS_GAME_STATS_GAME_TYPE, statsData: IStatsItem[] = [], shouldTranslate: boolean = true, isDark: boolean = true, headerText: string = '', listHeaderText: string = ''): void => {
  const children = <GameStatsInfoPopup statKey={statKey} gameType={gameType} statsData={statsData} shouldTranslate={shouldTranslate} isDark={isDark} headerText={headerText} listHeaderText={listHeaderText} />
  const data: BottomSheetDialogProps = { children }
  const bottomSheetData = getBottomSheetData(isDark)
  StoreRef.store?.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, ...data })
}
