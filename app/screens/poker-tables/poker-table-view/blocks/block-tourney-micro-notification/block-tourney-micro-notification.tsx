import React, { forwardRef, JSX, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { cancelAnimation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { getAvatarIcon, getImage } from '@assets'
import {
  CustomImage,
  CustomLinearGradient,
  CustomReanimatedLinearGradient,
  CustomText,
  CustomView,
  GradientText,
  IconAvatar,
  ReanimatedCustomImage
} from '@components'
import { TourneyMicroNotificationType } from '@constants'
import { animateTiming, customClearTimeout, Device } from '@utils'
import { GradientColors, styles } from './block-tourney-micro-notification.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { PokerTableType } from '@models'
import {
  AnimateSequence,
  AnimateSize,
  ConfigType,
  getNotificationProperties,
  GradientCord,
  InitConfig,
  ITM_COINS,
  MAX_POINTS,
  MicroNotificationData,
  SCALE,
  SCALE_POINTS
} from './block-tourney-micro-notification.props'

export interface BlockTourneyMicroNotificationRef {
  show: (type: TourneyMicroNotificationType, data: MicroNotificationData, duration: number) => void
}

const AnimateITMCoins = (props: { point: AnimatedPoint; timeline: SharedValue<number>; count: number }): JSX.Element => {
  const { point, timeline, count } = props

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const fx = Device.tableWidth / 2 + coords.translateX - Device.tableWidth + 25 * Device.tableScale
    const fy = Device.tableHeight / 2 + coords.translateY + 25 * Device.tableScale

    const translateXArray: number[] = [],
      translateYArray: number[] = [],
      input: number[] = [],
      scale: number[] = []

    Array(MAX_POINTS + SCALE_POINTS + 1).fill(0).forEach((_, index) => {
      const i = Math.max(0, index - count)
      const a = Math.max((i * fx) / MAX_POINTS, fx)
      const b = Math.min((i * fy) / MAX_POINTS, fy)

      translateXArray.push(a)
      translateYArray.push(b)
      scale.push(index === MAX_POINTS + SCALE_POINTS || index === 0 ? 0 : SCALE[count])
      input.push(index)
    })

    return {
      transform: [
        { translateX: interpolate(timeline.value, input, translateXArray) },
        { translateY: interpolate(timeline.value, input, translateYArray) },
        { scale: interpolate(timeline.value, input, scale) }
      ]
    }
  })

  return (
    <Reanimated.View style={[styles.ITMCoinContainer, containerStyle]}>
      <ReanimatedCustomImage source={getImage('micro_interaction_itm_coin_image')} style={styles.ITMCoinStyle} />
    </Reanimated.View>
  )
}

const ITMAnimate = ({ points, table }: { points: PlayerPoints; table: PokerTableType }): JSX.Element[][] => {
  const timeline = useSharedValue(0)
  const gameStates = table?.c?.gameState

  useEffect(() => {
    animateTiming(timeline, MAX_POINTS + SCALE_POINTS, { duration: 1000, delay: 1000 })

    return (): void => {
      cancelAnimation(timeline)
    }
  }, [])

  return gameStates?.userSeats?.map((userSeat, index) =>
    ITM_COINS.map((item) => (
      <AnimateITMCoins timeline={timeline} key={`${index}-${item}`} point={points?.seats[userSeat?.seatId]} count={item} />
    ))
  )
}

interface TourneyMicroNotificationProps {
  type: TourneyMicroNotificationType
  data: MicroNotificationData
  coordinatePoints: PlayerPoints
  table: PokerTableType
}

const TourneyMicroNotification = (props: TourneyMicroNotificationProps): JSX.Element => {
  const { type = TourneyMicroNotificationType.NONE, data = {}, coordinatePoints, table } = props
  const { avatarId } = data

  const {
    borderStyle,
    gradientColors,
    content,
    icon,
    isRowReverse,
    isChipLeader,
    isRankChange,
    isAnimatedIcon,
    iconGradientEndCods,
    titleGradientColors,
    iconSizeStyle
  } = getNotificationProperties(type, data)

  const animateTimeline = useSharedValue(0)

  const iconContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE),
    transform: [{ scale: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE) }]
  }), [])

  const startIconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animateTimeline.value, AnimateSequence.SHORT, AnimateSize.ICON_SCALE)
  }), [])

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

  const notificationContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animateTimeline.value, AnimateSequence.LONG, AnimateSize.NOTIFICATION_OPACITY),
    transform: [{ translateX: interpolate(animateTimeline.value, AnimateSequence.LONG, AnimateSize.NOTIFICATION_TRANSLATE) }]
  }), [])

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
      {TourneyMicroNotificationType.YOUR_ARE_IN_ITM === type && <ITMAnimate points={coordinatePoints} table={table} />}
      <CustomView style={styles.Container}>
        <Reanimated.View style={[styles.TableTopMenuButtonStat, iconContainerStyle]}>
          <CustomLinearGradient
            colors={gradientColors}
            start={iconGradientEndCods}
            end={GradientCord.DEFAULT_END}
            style={styles.AvatarWrapper}
          >
            {isAnimatedIcon
              ? (
                <CustomView style={[styles.ItmIconWrapper, borderStyle]}>
                  {icon ? <ReanimatedCustomImage source={icon} style={[styles.ArrowIcon, iconSizeStyle, animateStyle]} /> : null}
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
              <CustomView style={styles.TitleWrapper}>
                {content.iconImage
                  ? (
                    <CustomImage source={content.iconImage} style={styles.TicketIcon} />
                  )
                  : null}
                <GradientText style={styles.TitleText} angle={270} gradientColors={titleGradientColors} numberOfLines={1}>
                  {content.title}
                </GradientText>
              </CustomView>
              {content.desc
                ? (
                  <CustomText style={styles.DescriptionText} numberOfLines={1}>
                    {content.desc}
                  </CustomText>
                )
                : null}
            </CustomView>
          </CustomReanimatedLinearGradient>
        </CustomView>
      </CustomView>
      {isChipLeader && (
        <ReanimatedCustomImage source={getImage('micro_interaction_star_image')} style={[styles.StarIcon, startIconStyle]} />
      )}
    </>
  )
}

export const BlockTourneyMicroNotification = forwardRef((props: { points: PlayerPoints; table: PokerTableType }, ref) => {
  const [config, setConfig] = useState<ConfigType>({
    visible: false,
    type: TourneyMicroNotificationType.NONE,
    data: {}
  })

  const timeOut = useRef<Timeout>(null)

  const hide = (): void => {
    setConfig({
      visible: false,
      type: TourneyMicroNotificationType.NONE,
      data: {}
    })
    customClearTimeout(timeOut.current)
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
  return <TourneyMicroNotification coordinatePoints={props.points} table={props.table} {...config} />
})

BlockTourneyMicroNotification.displayName = 'BlockTourneyMicroNotification'
