import { useStores } from '@models'
import { UserCareerStatsData } from '@services'
import { colors as defaultColors, darkColors as defaultDarkColors, useTheme } from '@theme'
import { translate } from '@translate'

import {
  addCommasToNumber,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  formatDate,
  getPercentage,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import React, { FC, forwardRef, Fragment, Ref, RefObject, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Pressable, View } from 'react-native'
import Reanimated, {
  AnimatedStyle,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated'

import { CustomFastText, CustomReanimatedShadowedView, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import { onPressStatsInfo, SKILL_SCORE_LABEL_INFO_DATA, StatKeysType } from '../game-stats-info-popup'

import { makeStyles } from './skill-card-flip-view.styles'

const statsDataTemplate = [
  { key: 'totalWinnings', title: 'Winnings', isKLC: true, isCurrency: true },
  { key: 'biggestScore', title: 'Biggest Score', isKLC: true, isCurrency: true },
  { key: 'tournamentsPlayed', title: 'Played', isComma: true },
  { key: 'tournamentsCashed', title: 'Cashed', isComma: true, isPercent: true, percentBaseKey: 'tournamentsPlayed' },
  { key: 'finalTables', title: 'Final Tables', isComma: true },
  { key: 'tournamentsWon', title: 'Won', isComma: true },
  { key: 'regDate', title: 'Playing Since', dateFormat: DATE_FORMAT.MMM_YY }
]

const reverseStatsDataTemplate = [
  { key: 'skillScoreROI', title: 'ROI', statKey: StatKeysType.SKILL_SCORE_ROI },
  { key: 'skillScoreITM', title: 'ITM', statKey: StatKeysType.SKILL_SCORE_ITM },
  { key: 'skillScoreCashes', title: 'Winnings', statKey: StatKeysType.SKILL_SCORE_WINNINGS },
  { key: 'skillScoreTPlayedPercentile', title: 'Tournaments Played', statKey: StatKeysType.SKILL_SCORE_TOURNAMENT_PLAYED },
  { key: 'skillScoreFT', title: 'Final Tables', statKey: StatKeysType.SKILL_SCORE_FT },
  { key: 'skillScoreFirstRank', title: '1st Rank', statKey: StatKeysType.SKILL_SCORE_FIRST_RANK },
  { key: 'skillScoreBiggestScore', title: 'Biggest Score', statKey: StatKeysType.SKILL_SCORE_BIGGEST_SCORE }
]

interface IStatsItemsProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isSelf: boolean
  isForceDark: boolean
  animatedStyle: AnimatedStyle
  flipRef?: RefObject<number>
  flipContainer?: () => void
  isCapturingViewShot?: boolean
}

const StatsItems: FC<IStatsItemsProps> = (props) => {
  const { isSelf, isForceDark, careerData, selfCareerData, animatedStyle } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const statsData = useMemo(() => statsDataTemplate.map((data) => {
    let valueFormatted = careerData[data.key]
    let selfValueFormatted = selfCareerData[data.key]

    if (data.isComma || data.isKLC) {
      if (data.isKLC) {
        valueFormatted = convertNumberToCommasKLC(valueFormatted)
        selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
      } else {
        valueFormatted = addCommasToNumber(valueFormatted)
        selfValueFormatted = addCommasToNumber(selfValueFormatted)
      }
    }

    if (data.isKLC) {
      valueFormatted = convertNumberToCommasKLC(valueFormatted)
      selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
    }

    if (data.isCurrency) {
      valueFormatted = `${translate('common.rupee')}${valueFormatted}`
      selfValueFormatted = `${translate('common.rupee')}${selfValueFormatted}`
    }

    if (data.dateFormat) {
      valueFormatted = formatDate(valueFormatted, data.dateFormat).replace(' ', '\'')
      selfValueFormatted = formatDate(selfValueFormatted, data.dateFormat).replace(' ', '\'')
    }

    return {
      ...data,
      percentValue: data.isPercent ? getPercentage(careerData[data.key], careerData[data.percentBaseKey]) + '%' : '',
      selfPercentValue: data.isPercent ? getPercentage(selfCareerData[data.key], selfCareerData[data.percentBaseKey]) + '%' : '',
      value: careerData[data.key],
      selfValue: selfCareerData[data.key],
      valueFormatted: careerData[data.key] ? valueFormatted : '0',
      selfValueFormatted: selfCareerData[data.key] ? selfValueFormatted : '0'
    }
  }), [careerData, selfCareerData])

  return (
    <CustomReanimatedShadowedView style={[styles.VersusStatItemsParentContainer, animatedStyle]}>
      {statsData.map((statsItem, index) => (
        <Fragment key={`item-${statsItem.key}`}>
          <View key={`item-${statsItem.key}`} style={styles.VersusStatItemContainer}>
            {isSelf
              ? null
              : (
                <View style={styles.VersusValueContainer}>
                  <CustomFastText style={styles.VersusData} numberOfLines={1}>
                    {statsItem.valueFormatted}
                  </CustomFastText>
                  {statsItem.isPercent && statsItem.value
                    ? (
                      <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.percentValue})`}</CustomFastText>
                    )
                    : null}
                </View>
              )}
            <View style={styles.VersusStatsLabelBackground}>
              <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
            </View>

            <View style={styles.VersusValueSelfContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>
                {statsItem.selfValueFormatted}
              </CustomFastText>
              {statsItem.isPercent && statsItem.selfValue
                ? (
                  <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.selfPercentValue})`}</CustomFastText>
                )
                : null}
            </View>
          </View>
          {index !== statsData.length - 1
            ? (
              <View key={`divider-${statsItem.key}`} style={styles.DividerContainer}>
                {isSelf
                  ? null
                  : (
                    <>
                      <View style={styles.DividerOpponent} />
                      <View style={styles.DividerGap} />
                    </>
                  )}
                <View style={styles.DividerSelf} />
              </View>
            )
            : null}
        </Fragment>
      ))}
    </CustomReanimatedShadowedView>
  )
}

const StatsReverseItems: FC<IStatsItemsProps> = (props) => {
  const { isSelf, careerData, selfCareerData, isForceDark, animatedStyle, flipRef, flipContainer, isCapturingViewShot } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const store = useStores()

  const statsData = useMemo(() => reverseStatsDataTemplate.map((data) => ({
    ...data,
    value: careerData[data.key] ?? 0,
    selfValue: selfCareerData[data.key] ?? 0
  })), [careerData, selfCareerData])

  const onPressLabel = useCallback((statKey: StatKeysType): void => {
    if (flipRef?.current === 1) {
      trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_INFO_CLICKED, store?.AuthStore, { tool_tips: statKey  }, true, false)
      onPressStatsInfo(statKey, undefined, SKILL_SCORE_LABEL_INFO_DATA, true, isDark, translate('pokerShots.skillScoreLegendsHeaderText'), translate('pokerShots.skillScoreLegendsListHeaderText'))
    } else {
      flipContainer?.()
    }
  }, [isDark])

  return (
    <CustomReanimatedShadowedView
      style={[
        styles.VersusStatItemsParentContainer,
        styles.VersusStatReverseItemsParentContainer,
        animatedStyle
      ]}
    >
      {statsData.map((statsItem) => (
        <View key={`item-${statsItem.key}`} style={styles.VersusStatItemContainerReverse}>
          <View style={styles.VersusStatItemContainerReverseInner}>
            {isSelf
              ? null
              : (
                <View style={styles.VersusValueContainer}>
                  <CustomFastText style={styles.VersusData} numberOfLines={1}>
                    {statsItem.value}
                  </CustomFastText>
                </View>
              )}
            <CustomTouchableOpacity
              style={styles.VersusStatsLabelBackground}
              onPress={() => {
                onPressLabel(statsItem.statKey)
              }}
            >
              <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
              {
                !isCapturingViewShot
                  ? <Icon
                    name={'info-icon-cashier'}
                    color={isDark ? defaultColors.palette.grayBE : defaultColors.palette.black80}
                    size={11}
                    style={styles.InfoIconReverseLabel}
                  />
                  : null
              }
            </CustomTouchableOpacity>

            <View style={styles.VersusValueSelfContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>
                {statsItem.selfValue}
              </CustomFastText>
            </View>
          </View>
          <View style={styles.ProgressContainer}>
            {isSelf
              ? null
              : (
                <>
                  <View style={styles.ContainerProgressOpponent}>
                    <View style={[styles.ProgressOpponent, { width: `${(Number(statsItem.value || 1) / 1000) * 100}%` }]} />
                  </View>
                  <View style={styles.DividerGap} />
                </>
              )}
            <View style={[styles.ContainerProgressSelf, isSelf ? styles.ContainerProgressOnlySelf : {}]}>
              <View style={[styles.ProgressSelf, { width: `${(Number(statsItem.selfValue || 1) / 1000) * 100}%` }]} />
            </View>
          </View>
        </View>
      ))}
      <View style={styles.LastContainer}>
        <CustomFastText style={styles.LastContainerText}>{'Scores are relative to other users, shown on a scale of 1000, based on this year’s tournaments'}</CustomFastText>
      </View>
    </CustomReanimatedShadowedView>
  )
}

const FlipView = Reanimated.createAnimatedComponent(Pressable)
const FLIP_DURATION = 900

export interface ISkillCardFlipViewRef {
  flipContainer: ((animate?: boolean) => Promise<void>) | undefined
  getCurrentFlipValue: () => number
}

interface ISkillCardFlipViewProps {
  ref?: Ref<ISkillCardFlipViewRef>
  isSelf: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isForceDark?: boolean
  supportsFlip?: boolean
  isTutorialShown?: boolean
  isCapturingViewShot?: boolean
}

export const SkillCardFlipView = forwardRef((props: ISkillCardFlipViewProps, ref: Ref<ISkillCardFlipViewRef>) => {
  const { isSelf, careerData, selfCareerData, isForceDark = false, supportsFlip = true, isTutorialShown = false, isCapturingViewShot } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const store = useStores()

  const showFlipTip: boolean = useMemo(() => !isTutorialShown && store.AppStateStore.skillCardFlipTipCount < 2, [])

  const flip = useSharedValue(showFlipTip ? 1 : 0, true)
  const flipRef = useRef<number>(showFlipTip ? 1 : 0)

  const flipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, 90, -90, 0])
    const skew = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, -15, 15, 0])
    return {
      transform: [{ rotateY: `${rotate}deg` }, { skewY: `${skew}deg` }]
    }
  })

  const itemsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(flip.value, [0, 0.5, 0.5, 1], [1, 1, 0, 0])
    return {
      opacity
    }
  })

  const reverseItemsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, 0, 1, 1])
    return {
      opacity
    }
  })

  const toggleStat = useRef((toValue: number): void => {
    flipRef.current = toValue
  }).current

  const flipContainer = useCallback((animate = true, delay: number = 0, fireTrackEvent: boolean = true): Promise<void> => new Promise<void>((resolve) => {
    if (supportsFlip) {
      if (fireTrackEvent) {
        trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_FLIP_CLICKED, store?.AuthStore, {
          flips: flipRef.current === 0 ? 'to_back_side' : 'to_front_side'
        }, true, false)
      }
      const toValue = flipRef.current === 0 ? 1 : 0
      flip.value = withDelay(delay, withTiming(toValue, { duration: animate ? FLIP_DURATION / 2 : 10 }, () => {
        runOnJS(toggleStat)(toValue)
        runOnJS(resolve)()
      }))
    }
  }), [supportsFlip])

  const getCurrentFlipValue = useRef((): number => flipRef.current).current

  useEffect(() => {
    if (showFlipTip) {
      flipContainer(true, 500, false)
      store.AppStateStore.updateSkillCardFlipTipCount()
    }
  }, [])

  useImperativeHandle(ref, () => ({ flipContainer, getCurrentFlipValue }))

  return (
    <FlipView style={[styles.FlipStatsContainer, flipStyle]} onPress={() => flipContainer()}>
      <StatsItems
        careerData={careerData}
        selfCareerData={selfCareerData}
        isSelf={isSelf}
        isForceDark={isForceDark}
        animatedStyle={itemsStyle}
      />
      <StatsReverseItems
        careerData={careerData}
        selfCareerData={selfCareerData}
        isSelf={isSelf}
        isForceDark={isForceDark}
        animatedStyle={reverseItemsStyle}
        flipRef={flipRef}
        flipContainer={flipContainer}
        isCapturingViewShot={isCapturingViewShot}
      />
    </FlipView>
  )
})
