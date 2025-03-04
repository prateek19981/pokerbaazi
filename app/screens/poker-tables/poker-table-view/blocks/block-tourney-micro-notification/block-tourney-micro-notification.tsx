import React, { forwardRef, JSX, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ViewStyle } from 'react-native'
import Reanimated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { getAvatarIcon } from '@assets'
import {
  CustomLinearGradient,
  CustomReanimatedLinearGradient,
  CustomText,
  CustomView,
  GradientText,
  IconAvatar,
  ReanimatedCustomImage
} from '@components'
import { TourneyMicroNotificationType } from '@constants'
import { addCommasToNumber, animateTiming } from '@utils'
import {
  GradientBorderColor,
  GradientColors,
  IconSize,
  styles,
  TitleGradientColor
} from './block-tourney-micro-notification.styles'

interface MicroNotificationData {
  avatarId?: number
  username?: string
  rank?: number
  price?: number
}
interface TourneyMicroNotificationProps {
  type: TourneyMicroNotificationType
  data: MicroNotificationData
}

const AnimateSize = {
  PLACES_LEFT_FOR_ITM: [35, 35, 0],
  RANK_DOWN: [-120, -120, -64, -64, 0, 70],
  RANK_UP: [110, 110, 70, 70, 0, -70],
  NOTIFICATION_OPACITY: [0, 1, 1, 1, 1, 1],
  NOTIFICATION_TRANSLATE: [350, 350, 0, 0, 0, 0],
  ICON_SCALE: [0, 1, 1],
  DEFAULT: [45, 45, 5]
}
const AnimateSequence = {
  SHORT: [0, 1, 2],
  LONG: [0, 1, 2, 3, 4, 5]
}
const GradientCord = {
  PAY_JUMP_START: { x: 0, y: 1 },
  DEFAULT_START: { x: 0, y: 0 },
  DEFAULT_END: { x: 1, y: 1 }
}
const InitConfig = {
  SORT_VALUE: 2,
  LONG_VALUE: 5,
  SHORT_DURATION: 600,
  LONG_DURATION: 1500
}

export interface BlockTourneyMicroNotificationRef {
  show: (type: TourneyMicroNotificationType, data: MicroNotificationData, duration: number) => void
}

const getIcon = (type: TourneyMicroNotificationType): number => {
  const icons = {
    PLACES_LEFT_FOR_ITM: require('./assets/itm.webp'),
    RANK_UP: require('./assets/rank-up.webp'),
    TOP_TEN_RANK: require('./assets/rank-up.webp'),
    RANK_DOWN: require('./assets/rank-down.webp'),
    PAY_JUMP: require('./assets/coin.webp'),
    YOUR_ARE_IN_ITM: require('./assets/coin.webp')
  }
  return icons[type] || ''
}

const getNotificationText = (
  type: TourneyMicroNotificationType,
  values?: { username?: string; rank?: number; price?: number }
): { title: string; desc: string } => {
  const { username = '', rank = 0, price = 0 } = values || {}
  switch (type) {
    case TourneyMicroNotificationType.STAR_PLAYER_JOINED:
      return { title: username, desc: 'joined this tournament' }
    case TourneyMicroNotificationType.CHIP_LEADER_CHANGED:
      return { title: username, desc: 'is new chip leader' }
    case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
      return { title: `${rank} ${rank > 1 ? 'Places' : 'Place'}`, desc: 'Left for ITM' }
    case TourneyMicroNotificationType.PAY_JUMP:
      return { title: `₹ ${addCommasToNumber(price)}`, desc: 'Next payout level unlocked!' }
    case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
      return { title: 'ITM reached!', desc: 'No more sweating the bubble' }
    case TourneyMicroNotificationType.RANK_UP:
      return { title: `${rank} RANKS`, desc: 'You just moved up' }
    case TourneyMicroNotificationType.RANK_DOWN:
      return { title: `${rank} RANKS`, desc: 'You just moved down' }
    case TourneyMicroNotificationType.TOP_TEN_RANK:
      return {title: 'TOP 10 RANKS', desc: 'You just moved to'}
    default:
      return { title: 'Notification', desc: 'Unknown event' }
  }
}

const TourneyMicroNotification = (props: TourneyMicroNotificationProps): JSX.Element => {
  const { type = TourneyMicroNotificationType.NONE, data = {} } = props
  const { avatarId, rank, username, price } = data

  const isAnimatedIcon = ![TourneyMicroNotificationType.CHIP_LEADER_CHANGED, TourneyMicroNotificationType.STAR_PLAYER_JOINED].includes(type)
  const gradientColors = [
    TourneyMicroNotificationType.PAY_JUMP,
    TourneyMicroNotificationType.YOUR_ARE_IN_ITM,
    TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM
  ].includes(type)
    ? GradientColors.PAY_JUMP
    : [TourneyMicroNotificationType.RANK_UP, TourneyMicroNotificationType.RANK_DOWN, TourneyMicroNotificationType.TOP_TEN_RANK].includes(type)
      ? GradientColors.RANK_UP
      : GradientColors.DEFAULT
  const iconGradientEndCods =  [TourneyMicroNotificationType.PAY_JUMP, TourneyMicroNotificationType.YOUR_ARE_IN_ITM].includes(type)
    ? GradientCord.PAY_JUMP_START
    : GradientCord.DEFAULT_START
  const borderColor = ((): ViewStyle => {
    switch (type) {
      case TourneyMicroNotificationType.PAY_JUMP:
      case TourneyMicroNotificationType.YOUR_ARE_IN_ITM:
      case TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM:
        return GradientBorderColor.PAY_JUMP
      case TourneyMicroNotificationType.RANK_DOWN:
        return GradientBorderColor.RANK_DOWN
      case TourneyMicroNotificationType.RANK_UP:
        return GradientBorderColor.RANK_UP
      case TourneyMicroNotificationType.TOP_TEN_RANK:
        return GradientBorderColor.RANK_UP
      default:
        return {}
    }
  })()
  const isChipLeader = TourneyMicroNotificationType.CHIP_LEADER_CHANGED === type
  const isRankChange = [TourneyMicroNotificationType.RANK_DOWN, TourneyMicroNotificationType.RANK_UP, TourneyMicroNotificationType.TOP_TEN_RANK].includes(type)
  const isRowReverse = [
    TourneyMicroNotificationType.PAY_JUMP,
    TourneyMicroNotificationType.YOUR_ARE_IN_ITM,
    TourneyMicroNotificationType.RANK_UP,
    TourneyMicroNotificationType.TOP_TEN_RANK,
    TourneyMicroNotificationType.RANK_DOWN
  ].includes(type)
  const { title, desc } = getNotificationText(type, { username, rank, price })
  const titleGradientColors =
    TourneyMicroNotificationType.RANK_DOWN === type
      ? TitleGradientColor.RANK_DOWN
      : [TourneyMicroNotificationType.RANK_UP, TourneyMicroNotificationType.TOP_TEN_RANK].includes(type)
        ? TitleGradientColor.RANK_UP
        : TitleGradientColor.DEFAULT

  const iconSizeStyle = TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM === type
    ? IconSize.ITM :
    [TourneyMicroNotificationType.PAY_JUMP, TourneyMicroNotificationType.YOUR_ARE_IN_ITM].includes(type)
      ? IconSize.COIN :
      isRankChange
        ? IconSize.ARROW
        : {}

  const animateTimeline = useSharedValue(0)

  const iconContainerStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE),
      transform: [{ scale: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE) }]
    }),
    []
  )

  const startIconStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE)
    }),
    []
  )

  const animateStyle = useAnimatedStyle(() => {
    if (isRankChange) {
      const outRange = type === TourneyMicroNotificationType.RANK_DOWN ? AnimateSize.RANK_DOWN : AnimateSize.RANK_UP
      return {
        transform: [{ translateY: interpolate(animateTimeline.value, AnimateSequence.LONG, outRange) }]
      }
    } else {
      return {
        transform: [
          {
            translateY: interpolate(
              animateTimeline.value,
              AnimateSequence.SHORT,
              TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM === type ? AnimateSize.PLACES_LEFT_FOR_ITM : AnimateSize.DEFAULT
            )
          }
        ]
      }
    }
  }, [])

  const notificationContainerStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(animateTimeline.value, AnimateSequence.LONG, AnimateSize.NOTIFICATION_OPACITY),
      transform: [{ translateX: interpolate(animateTimeline.value, AnimateSequence.LONG, AnimateSize.NOTIFICATION_TRANSLATE) }]
    }),
    []
  )

  useEffect(() => {
    const toValue = isRankChange ? InitConfig.LONG_VALUE : InitConfig.SORT_VALUE
    const duration = isRankChange ? InitConfig.LONG_DURATION : InitConfig.SHORT_DURATION
    animateTiming(animateTimeline, toValue, { duration })

    return (): void => {
      cancelAnimation(animateTimeline)
    }
  }, [])

  return (
    <>
      {isChipLeader && <ReanimatedCustomImage source={require('./assets/star.webp')} style={[styles.StarIcon, startIconStyle]} />}
      <CustomView style={styles.Container}>
        <Reanimated.View style={[styles.TableTopMenuButtonStat, iconContainerStyle]}>
          <CustomLinearGradient
            colors={gradientColors}
            start={iconGradientEndCods}
            end={GradientCord.DEFAULT_END}
            style={[styles.AvatarWrapper, borderColor]}
          >
            {isAnimatedIcon
              ? (
                <CustomView style={styles.ItmIconWrapper}>
                  <ReanimatedCustomImage
                    source={getIcon(type)}
                    style={[
                      styles.ArrowIcon,
                      iconSizeStyle,
                      animateStyle
                    ]}
                  />
                </CustomView>
              )
              : (
                <IconAvatar showRing={false} icon={getAvatarIcon(avatarId)} style={styles.Avatar} />
              )}
          </CustomLinearGradient>
        </Reanimated.View>
        <CustomView style={styles.NotificationContainer}>
          <CustomReanimatedLinearGradient
            start={GradientCord.DEFAULT_START}
            end={GradientCord.DEFAULT_END}
            style={[styles.Notification, notificationContainerStyle]}
            colors={GradientColors.PAY_JUMP}
          >
            <CustomView style={[styles.TextOrder, isRowReverse && styles.ReverseTextOrder]}>
              <GradientText style={styles.TitleText} angle={270} gradientColors={titleGradientColors} numberOfLines={1}>
                {title}
              </GradientText>
              <CustomText style={styles.DescriptionText} numberOfLines={1}>
                {desc}
              </CustomText>
            </CustomView>
          </CustomReanimatedLinearGradient>
        </CustomView>
      </CustomView>
    </>
  )
}

export const BlockTourneyMicroNotification = forwardRef((_, ref) => {
  const [config, setConfig] = useState<TourneyMicroNotificationProps & { visible: boolean }>({
    visible: false,
    type: TourneyMicroNotificationType.NONE,
    data: {}
  })

  const timeOut = useRef<Timeout>()

  const hide = (): void => {

    setConfig({
      visible: false,
      type: TourneyMicroNotificationType.NONE,
      data: {}
    })
    timeOut.current && clearTimeout(timeOut.current)
  }

  const show = (type: TourneyMicroNotificationType, microNotificationData: MicroNotificationData, duration = 5000): void => {
    setConfig({
      visible: type !== TourneyMicroNotificationType.NONE,
      type,
      data: microNotificationData
    })
    timeOut.current = setTimeout(hide, duration)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  useEffect(() => (): void => {
    timeOut.current && clearTimeout(timeOut.current)
  }, [])

  if (!config.visible) {
    return null
  }
  return <TourneyMicroNotification {...config} />
})

BlockTourneyMicroNotification.displayName = 'BlockTourneyMicroNotification'
