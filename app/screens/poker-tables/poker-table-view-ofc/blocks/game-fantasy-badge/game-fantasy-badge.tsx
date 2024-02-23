import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { FANTASY_GRADIENT_COLORS, styles } from './game-fantasy-badge.styles'
import { GamePoint } from '../common/common'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomImage, GradientText } from '@components'
import { Device } from '@utils'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { translate } from '@translate'
import { getImage } from '@assets'

const SHOW_DURATION = 250

export interface GameFantasyBadgeProps {
  seatId: number
  badgePosition: GamePoint
  table: PokerTableViewOFC
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export interface GameFantasyBadgeRef {
  show(): void
  hide(): void
}

export const GameFantasyBadge = forwardRef((props: GameFantasyBadgeProps, ref: ForwardedRef<GameFantasyBadgeRef>) => {
  const { seatId, badgePosition, table, blocksNotInitialized } = props
  const [isVisible, setIsVisible] = useState(false)

  const { userSeatId, userSeated } = table.connector.gameState
  const bottomSeat = userSeated ? userSeatId : 0

  const badgeVisibility = useSharedValue(1)

  const badgeStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value
      ? {
          transform: [{ translateX: badgePosition.x }, { translateY: badgePosition.y }],
          opacity: badgeVisibility.value,
        }
      : {
          translateX: badgePosition.x,
          translateY: badgePosition.y,
          opacity: badgeVisibility.value,
        }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({
    show: async () => {
      setIsVisible(true)
      badgeVisibility.value = withTiming(1, { duration: SHOW_DURATION })
    },
    hide: async () => {
      setIsVisible(false)
      badgeVisibility.value = withTiming(0, { duration: SHOW_DURATION })
    },
  }))

  if (!isVisible) {
    return null
  }

  return (
    <Animated.View style={[badgeStyle, styles.BadgeContainer]}>
      <CustomImage
        source={getImage('image_fantasy_badge_shadow')}
        resizeMode={'stretch'}
        style={seatId === bottomSeat ? styles.FoulBig : styles.FoulSmall}
      />
      <GradientText
        useAngle={true}
        angle={180}
        gradientColors={FANTASY_GRADIENT_COLORS}
        style={[styles.Fantasy, seatId === bottomSeat ? styles.FontSizeBig : styles.FontSizeSmall]}
      >
        {translate('ofc.fantasy')}
      </GradientText>
    </Animated.View>
  )
})

export interface GameFantasyBadgesRef {
  getByIndex: (index: number) => GameFantasyBadgeRef
  getAll: () => GameFantasyBadgeRef[]
  reposition: () => void
}

export interface GameFantasyBadgesProps {
  points: UseGamePoints
  ref?: Ref<GameFantasyBadgesRef>
  table: PokerTableViewOFC
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export const GameFantasyBadges = forwardRef((props: GameFantasyBadgesProps, ref: Ref<GameFantasyBadgesRef>) => {
  const { points, table, blocksNotInitialized } = props
  const numberOfSeats = points.numberOfSeats
  const badgesRef = useRef<GameFantasyBadgeRef[]>([])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setRender] = useState(Date.now())

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => badgesRef.current[index],
    getAll: () => badgesRef.current,
    reposition: () => {
      setRender(Date.now())
    },
  }))

  const badge = Array.from({ length: numberOfSeats }, (empty, seatId) => {
    const badgePosition = points.fantasyBadges[seatId][0]
    const ref = (ref) => {
      badgesRef.current[seatId] = ref
    }

    return (
      <GameFantasyBadge table={table} badgePosition={badgePosition} key={seatId} seatId={seatId} ref={ref} blocksNotInitialized={blocksNotInitialized} />
    )
  })

  return <>{badge}</>
})
