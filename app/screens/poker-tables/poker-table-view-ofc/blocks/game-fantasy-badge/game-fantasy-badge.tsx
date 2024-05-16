import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { styles } from './game-fantasy-badge.styles'
import { GamePoint } from '../common/common'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomImage } from '@components'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'

export interface GameFantasyBadgeProps {
  seatId: number
  badgePosition: GamePoint
  table: PokerTableViewOFC
}

export interface GameFantasyBadgeRef {
  show(): void
  hide(): void
}

export const GameFantasyBadge = forwardRef((props: GameFantasyBadgeProps, ref: ForwardedRef<GameFantasyBadgeRef>) => {
  const { seatId, badgePosition, table } = props
  const [isVisible, setIsVisible] = useState(false)

  const { userSeatId, userSeated } = table.connector.gameState
  const bottomSeat = userSeated ? userSeatId : 0

  const badgeStyle = useMemo(() => {
    return {
      transform: [{ translateX: badgePosition.x }, { translateY: badgePosition.y + (12 * Device.tableScale) }],
    }
  }, [badgePosition])

  const show = useRef(() => {
    setIsVisible(true)
  }).current

  const hide = useRef(() => {
    setIsVisible(false)
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <CustomImage source={getImage('ofc_fantasy_badge')} style={[badgeStyle, styles.FantasyBadgeImage, seatId !== bottomSeat && styles.FantasyBadgeImageSmall]}/>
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
}

export const GameFantasyBadges = forwardRef((props: GameFantasyBadgesProps, ref: Ref<GameFantasyBadgesRef>) => {
  const { points, table } = props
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
      <GameFantasyBadge table={table} badgePosition={badgePosition} key={seatId} seatId={seatId} ref={ref} />
    )
  })

  return <>{badge}</>
})
