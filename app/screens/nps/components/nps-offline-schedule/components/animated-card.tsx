import React, { useEffect } from 'react'
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'

import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { EventRound, EventStatus } from '../../../../../models/nps'

import { styles } from './animated-card.styles.ts'

const AnimatedCard = ({ data, expanded, onToggle, onCardPress }) => {
  const height = useSharedValue(0)
  const opacity = useSharedValue(0)

  const isBreakRound = data?.round === EventRound.THIRD
  const isUpcoming = data?.status?.toLowerCase() === EventStatus.UPCOMING
  const isOngoing = data?.status?.toLowerCase() === EventStatus.ONGOING
  const isComplete = data?.status?.toLowerCase() === EventStatus.COMPLETE

  useEffect(() => {
    if (expanded) {
      height.value = withTiming(80) // Adjust based on content
      opacity.value = withTiming(1)
    } else {
      height.value = withTiming(0)
      opacity.value = withTiming(0)
    }
  }, [expanded, height, opacity])

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: opacity.value
  }))

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString) // Convert string to Date object

    const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit' }).format(date)
    const month = new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)
    const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(date)

    return `${day} ${month} (${weekday})`
  }

  return (
    <CustomTouchableOpacity style={styles.Card} onPress={onCardPress} disabled={isBreakRound}>
      <CustomView style={styles.CardHeader}>
        <CustomView style={styles.RoundDateContainer}>
          <CustomText style={styles.RoundNumber}>{data.name}:</CustomText>
          <CustomText style={styles.Date}>{formatDate(data.date)}</CustomText>
        </CustomView>
        {!isBreakRound &&
          <CustomView style={styles.EventStatusContainer}>
            {isComplete && <CustomImage source={getImage('nps_event_complete')} style={styles.EventCompleteIcon} />}
            {isOngoing && <Icon name={'radio-checked'} size={16} color={colors.palette.orange} />}
            {isUpcoming && <CustomImage source={getImage('nps_status')} style={styles.EventCompleteIcon} />}
            <CustomText
              style={[styles.EventStatus, isOngoing && { color: colors.palette.orange }, isComplete && { color: colors.palette.green65 }]}
            >
              {data.status}
            </CustomText>
          </CustomView>
        }
      </CustomView>
      <CustomView style={styles.CardRoundDetails}>
        <CustomView style={styles.CardTitleContainer}>
          <CustomText numberOfLines={1} style={styles.CardTitle}>{data.eventName}</CustomText>
          {!isBreakRound && <Icon name={'info-icon-big'} size={14} color={colors.palette.white} style={styles.InfoIcon} />}
        </CustomView>
        <Animated.View style={[styles.AnimatedTopContainer, animatedStyle]}>
          <CustomView style={styles.AnimatedContainer}>
            <CustomView style={styles.StartingStackContainer}>
              <CustomImage source={getImage('nps_starting_stack_card')} style={styles.NpsStaringStackIcon} />
              <CustomView>
                <CustomText style={styles.StartingStackValue}>{convertNumberToCommasKLC(data?.startingStake, true)}</CustomText>
                <CustomText style={styles.StartingStackTitle}>Starting Stack</CustomText>
              </CustomView>
            </CustomView>
            <CustomView style={styles.BlindsUpContainer}>
              <CustomImage source={getImage('nps_blinds_up_card')} style={styles.NpsBlindsUpIcon} />
              <CustomView>
                <CustomText style={styles.BlindsUpValue}>{data?.blindsUpIn} Mins</CustomText>
                <CustomText style={styles.BlindsUpTitle}>Blinds Up In</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        </Animated.View>
        {!isBreakRound && (
          <CustomView style={styles.ToggleBtnTopContainer}>
            <CustomTouchableOpacity onPress={onToggle} style={styles.ToggleBtnInnerContainer}>
              <CustomImageBackground source={getImage('nps_card_more_less')} style={styles.ToggleBtnContainer}>
                <CustomText style={styles.ToggleBtn}>{expanded ? 'View Less' : 'View More'}</CustomText>
                <Icon name={expanded ? 'table-arrow-up' : 'table-arrow-down'} size={8} color={colors.palette.white} />
              </CustomImageBackground>
            </CustomTouchableOpacity>
          </CustomView>
        )}
        {isBreakRound && (
          <CustomView style={styles.ChillImageContainer}>
            <CustomImage source={getImage('nps_chill_bg')} style={styles.ChillImage} resizeMode={'contain'}/>
          </CustomView>
        )}
      </CustomView>
    </CustomTouchableOpacity>
  )
}

export default AnimatedCard
