import { useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { Device } from '@utils'
import { getEllipsePoints } from './get-ellipse-points'

export const usePlayerPoints = (numberOfSeats) => {
  const result = []
  const { points, layout } = getEllipsePoints(145, 140, 150, 140, 200, Device.tableHeight / 600)

  const seatShift = useRef(new Animated.Value(0)).current

  const playerPoints = layout[numberOfSeats]

  const playerIndexInputRange = new Array(numberOfSeats).fill(0).map((v, i) => i)
  const playerValueInputRange = new Array(points.length).fill(0).map((v, i) => i)

  const playerPointOutputRangeX = playerValueInputRange.map(v => points[v].x)
  const playerPointOutputRangeY = playerValueInputRange.map(v => points[v].y)

  for (let i = 0; i < playerPoints.length; i++) {
    const seatIndex = useRef(Animated.add(seatShift, i)).current

    const seatValue = useRef(seatIndex.interpolate({
      inputRange: playerIndexInputRange,
      outputRange: playerPoints,
    })).current

    const playerImageX = useRef(seatValue.interpolate({
      inputRange: playerValueInputRange,
      outputRange: playerPointOutputRangeX,
    })).current

    const playerImageY = useRef(seatValue.interpolate({
      inputRange: playerValueInputRange,
      outputRange: playerPointOutputRangeY,
    })).current

    const playerBadgeX = useRef(Animated.add(playerImageX, 0)).current
    const playerBadgeY = useRef(Animated.add(playerImageY, 30 * Device.tableScale)).current

    result.push({
      playerImage: { x: playerImageX, y: playerImageY },
      playerBadge: { x: playerBadgeX, y: playerBadgeY },
    })
  }

  return result
}
