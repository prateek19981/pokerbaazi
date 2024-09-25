import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'
import { ContextMenuAction } from 'react-native-context-menu-view'

import { AnimationType, CustomFastText, CustomPressable, Icon, SkillScore } from '@components'
import { CAREER_STATS_KEYS, ESkillScorePlayerType, TABLE_CAREER_FILTERS } from '@constants'
import { UserCareerStatsData } from '@services'
import { colors } from '@theme'

import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { FilterContextMenu } from '../filter-context-menu/filter-context-menu'
import { LifetimeCareerStats } from '../lifetime-career-stats/lifetime-career-stats'
import { TournamentScores } from '../tournament-scores/tournament-scores'
import { styles } from './career-stats.styles'

export interface CareerStatsProps {
  careerData: UserCareerStatsData
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
  onViewSkillCard: () => void
  isOpponent: boolean
  highlightSkillCard: boolean
  setHighlightCareerTab: (value: boolean) => void
}

export const CareerStats = memo((props: CareerStatsProps) => {
  const { careerData, selectedFilter, setSelectedFilter, onViewSkillCard, isOpponent = true, setHighlightCareerTab } = props

  const [highlightSkillCard, setHighlightSkillCard] = useState<boolean>(props.highlightSkillCard)

  const animatedValue = useSharedValue<number>(0, true)
  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(animatedValue.value, [0, 1], [1, 1.05])
    return {
      transform: [{ scale }]
    }
  }, [])

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    TABLE_CAREER_FILTERS.forEach((filter) => {
      data.push({ title: filter.title, selected: selectedFilter.key === filter.key })
    })
    return data
  }, [selectedFilter])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index === 0 || nativeEvent?.index) {
      const userSelection = TABLE_CAREER_FILTERS[nativeEvent.index]
      setSelectedFilter(userSelection)
    }
  }).current

  const onPressSkillCard = useRef((): void => {
    setHighlightSkillCard(false)
    setHighlightCareerTab(false)
    onViewSkillCard()
  }).current

  const CareerStatsContent = useMemo(() => {
    switch (selectedFilter.key) {
      case CAREER_STATS_KEYS.CAREER:
        return <LifetimeCareerStats careerData={careerData} />
      case CAREER_STATS_KEYS.TOP_FIVE_SCORES:
        return <TournamentScores tournamentScores={careerData.topScores} />
      case CAREER_STATS_KEYS.RECENT_FIVE_SCORES:
        return <TournamentScores tournamentScores={careerData.recentActivities} />
      default:
        return null
    }
  }, [selectedFilter, careerData, highlightSkillCard])

  const animate = useRef((): void => {
    animatedValue.value = withRepeat(withSequence(withTiming(1, { duration: 700 }), withTiming(0, { duration: 700 })), -1, false)
  }).current

  useEffect(() => {
    if (highlightSkillCard) {
      animate()
    } else {
      cancelAnimation(animatedValue)
    }
  }, [highlightSkillCard])

  return (
    <View style={styles.TournamentStatisticContainer}>
      <View style={styles.FiltersRow}>
        <FilterContextMenu
          onContextMenuPress={onContextMenuPress}
          ContextMenuActionsFilters={ContextMenuActionsFilters}
          selectedTitle={selectedFilter.title}
          width={160}
        />
        <CustomPressable
          animated={true}
          useRn={false}
          animationType={AnimationType.OPACITY}
          style={[styles.SkillScoreOuterContainer, animatedStyle]}
          onPress={onPressSkillCard}
        >
          <SkillScore
            containerStyle={styles.SkillScoreContainerStyle}
            textContainerStyle={styles.SkillScoreTextContainer}
            textStyle={styles.SkillScoreText}
            skillScore={careerData.skillScore ?? -1}
            playerType={ESkillScorePlayerType.GENERIC}
            isLoading={false}
            animateOnLoad={false}
          />
          <View style={styles.SkillScoreContentContainer}>
            <View style={styles.SkillScoreLabelContainer}>
              <CustomFastText style={styles.SkillScoreLabel}>{`Skill ${isOpponent ? 'Score' : 'Card'}`}</CustomFastText>
              <Icon name="header-back" size={16} color={colors.palette.blueE3} style={styles.Arrow} />
            </View>
            {
              isOpponent
                ? <CustomFastText style={styles.SkillScoreSubLabel}>{isOpponent ? 'View & Compare' : 'View'}</CustomFastText>
                : null
            }
          </View>
        </CustomPressable>
      </View>
      {CareerStatsContent}
    </View>
  )
})
