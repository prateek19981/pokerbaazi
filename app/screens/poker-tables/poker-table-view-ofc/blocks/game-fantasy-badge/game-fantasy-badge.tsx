import React, { ForwardedRef, forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import {
  FantasyContainerHeight,
  FantasyContainerSmallHeight,
  FantasyContainerSmallWidth,
  FantasyContainerWidth,
  LinearColors,
  styles,
} from './game-fantasy-badge.styles'
import { GamePoint, PointPosition } from '../common/common'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomImage, CustomReanimatedLinearGradient } from '@components'
import { getImage, getOFCFantasyCountImage, OFCFantasyLetters, OFCFantasyLettersType } from '@assets'
import { TransformsStyle, View } from 'react-native'
import { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { withAnchorPointWorklet } from '@baazi-games/rn-utils-anchor-point'
import { Point as AnchorPoint, Size as AnchorPointSize, } from '@baazi-games/rn-utils-anchor-point/src/anchor-point.props'
import { parseBool } from '@baazi-games/js-common-utils'
import { useStores } from '@models'

export interface GameFantasyBadgeProps {
  badgePositions: GamePoint[]
  seatId: number
}

export interface GameFantasyBadgeRef {
  show(fantasyCount?: number, isWin?: boolean): void
  hide(): void
}

interface IOFCFantasyCountProps {
  bottomSeat: boolean
  fantasyCount: number
  seatId: number
}
const OFCFantasyCount = (props: IOFCFantasyCountProps) => {
  const { bottomSeat, fantasyCount, seatId } = props
  if (fantasyCount > 1) {
    const fantasyCountChars = String(fantasyCount).split('')
    if (fantasyCountChars && fantasyCountChars.length && fantasyCountChars[0]) {
      const charImages = []
      fantasyCountChars.forEach((char, index) => {
        if (char && OFCFantasyLetters.includes(char as OFCFantasyLettersType)) {
          charImages.push(<CustomImage key={`game-fantasy-badge-char-seat-${seatId}-fc-${fantasyCount}-${index}`} source={getOFCFantasyCountImage(char as OFCFantasyLettersType)} style={[styles.FantasyBadgeChar, !bottomSeat && styles.FantasyBadgeCharSmall]} resizeMode={'contain'}/>)
        }
      })
      if (charImages.length) {
        return (
          <View style={styles.FantasyBadgeCharContainer}>
            <CustomImage source={getOFCFantasyCountImage('x')} style={[styles.FantasyBadgeChar, !bottomSeat && styles.FantasyBadgeCharSmall]} resizeMode={'contain'}/>
            {charImages}
          </View>
        )
      }
    }
  }
  return null
}

interface IFantasyBadgeAnimatedComponentProps {
  badgePositions: GamePoint[]
  fantasyCount: number
  seatId: number
  isWin: boolean
}

const FantasyBadgeAnimatedComponent = memo((props: IFantasyBadgeAnimatedComponentProps) => {
  const { badgePositions, fantasyCount, seatId, isWin } = props
  const timeline = useSharedValue(0, true)

  const badgePosition = useMemo(() => {
    return isWin ? badgePositions[1] : badgePositions[0]
  }, [isWin, badgePositions])

  const bottomSeat: boolean = useMemo(() => {
    return badgePosition.position === PointPosition.Bottom
  }, [badgePosition.position])

  const anchorPointSize: AnchorPointSize = useMemo(() => {
    return bottomSeat
      ? { width: FantasyContainerWidth, height: FantasyContainerHeight }
      : { width: FantasyContainerSmallWidth, height: FantasyContainerSmallHeight }
  }, [bottomSeat])

  const anchorPoint: AnchorPoint = useMemo(() => {
    if (badgePosition.position === PointPosition.Bottom) {
      return { x: 0.5, y: 6.5 }
    } else if (badgePosition.position === PointPosition.Left) {
      return { x: 0, y: -2 }
    } else if (badgePosition.position === PointPosition.Right) {
      return { x: 1, y: -2 }
    } else if (badgePosition.position === PointPosition.Center) {
      return { x: 0, y: -5 }
    }
    return { x: 0.5, y: 6.5 }
  }, [badgePosition.position])

  const fantasyStyleAnimated = useAnimatedStyle(() => {
    const scale = interpolate(timeline.value, [0, 1], [5, 1])
    const transform: TransformsStyle = {
      transform: [
        { perspective: 400 },
        { scale },
        { translateX: badgePosition.x },
        { translateY: badgePosition.y }
      ],
    }
    return withAnchorPointWorklet(transform, anchorPoint, anchorPointSize)
  }, [badgePosition.x, badgePosition.y, anchorPoint])

  useEffect(() => {
    timeline.value = 0
    timeline.value = withTiming(1, { duration: 300 })
  }, [fantasyCount, isWin])

  return (
    <CustomReanimatedLinearGradient
      style={[fantasyStyleAnimated, styles.FantasyBadgeContainer, !bottomSeat && styles.FantasyBadgeContainerSmall]}
      colors={LinearColors}
      useAngle={true}
      angle={90}
    >
      <View style={styles.FantasyBadgeInnerContainer}>
        <CustomImage source={getImage('ofc_fantasy_badge')} style={[styles.FantasyBadgeImage, !bottomSeat && styles.FantasyBadgeImageSmall]} resizeMode={'contain'}/>
        <OFCFantasyCount seatId={seatId} fantasyCount={fantasyCount} bottomSeat={bottomSeat} />
      </View>
    </CustomReanimatedLinearGradient>
  )
})

export const GameFantasyBadge = forwardRef((props: GameFantasyBadgeProps, ref: ForwardedRef<GameFantasyBadgeRef>) => {
  const { badgePositions, seatId } = props
  const store = useStores()
  const [isVisible, setIsVisible] = useState(false)
  const [fantasyCount, setFantasyCount] = useState(0)
  const [isWin, setIsWin] = useState(false)

  const fantasyCountEnabled: boolean = useMemo(() => parseBool(store.AppStaticConfigStore.ofcGameConfig?.fantasyCountEnabled), [])

  const show = useRef((fantasyCount: number = 0, isWin = false) => {
    setIsVisible(true)
    setIsWin(isWin)
    setFantasyCount(fantasyCountEnabled ? (Number(fantasyCount || 0) || 0) : 0)
  }).current

  const hide = useRef(() => {
    setIsVisible(false)
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) { return null }

  return (
    <FantasyBadgeAnimatedComponent seatId={seatId} badgePositions={badgePositions} isWin={isWin} fantasyCount={fantasyCount} />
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
}

const GameFantasyBadgesComponent = forwardRef((props: GameFantasyBadgesProps, ref: Ref<GameFantasyBadgesRef>) => {
  const { points } = props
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
    return (
      <GameFantasyBadge
        badgePositions={points.fantasyBadges[seatId]}
        key={`game-fantasy-badge-${seatId}`}
        ref={(ref) => {
          badgesRef.current[seatId] = ref
        }}
        seatId={seatId}
      />
    )
  })

  return <>{badge}</>
})

export const GameFantasyBadges = memo(GameFantasyBadgesComponent)
