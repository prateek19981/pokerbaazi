import { useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { Device } from '@utils'
import { getEllipsePoints } from './get-ellipse-points'
import AnimatedMath from 'react-native-animated-math'

export const usePlayerPoints = (numberOfSeats) => {
  const result = []
  const { points, layout } = getEllipsePoints(145, 140, 150, 140, 200, Device.tableHeight / 600)

  const seatShift = useRef(new Animated.Value(0)).current

  const playerPoints = layout[numberOfSeats]

  const playerIndexInputRange = new Array(numberOfSeats).fill(0).map((v, i) => i)
  const playerValueInputRange = new Array(points.length * 2).fill(0).map((v, i) => i).filter((item, i) => i % 10 === 0)

  const playerPointOutputRangeX = playerValueInputRange.map(v => points[(1000 + v) % 1000].x)
  const playerPointOutputRangeY = playerValueInputRange.map(v => points[(1000 + v) % 1000].y)

  // const playerPointOutputRangeX = playerValueInputRange.map(v => points[v].x)
  // const playerPointOutputRangeY = playerValueInputRange.map(v => points[v].y)

  // console.log('playerValueInputRange: ', playerValueInputRange)
  // console.log('playerPointOutputRangeX: ', playerPointOutputRangeX)

  const PI = Math.PI

  const cardsDistanceFromImage = 35 * Device.tableScale

  for (let i = 0; i < playerPoints.length; i++) {
    // Generic base point values
    //
    const seatIndex = useRef(Animated.add(seatShift, i)).current
    const seatValue = useRef(seatIndex.interpolate({
      inputRange: playerIndexInputRange,
      outputRange: playerPoints,
    })).current

    // Player image
    //
    const playerImageX = useRef(seatValue.interpolate({
      inputRange: playerValueInputRange,
      outputRange: playerPointOutputRangeX,
    })).current
    const playerImageY = useRef(seatValue.interpolate({
      inputRange: playerValueInputRange,
      outputRange: playerPointOutputRangeY,
    })).current

    // Player badge
    //
    const playerBadgeX = useRef(Animated.add(playerImageX, 0)).current
    const playerBadgeY = useRef(Animated.add(playerImageY, 30 * Device.tableScale)).current

    // Player cards
    const playerCardsAngle = seatValue.interpolate({
      inputRange: [0, 500, 500 + 150, 1000 - 150, 999],
      outputRange: [PI, PI, 0, 0, PI],
    })
    const playerCardsX = useRef(Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(playerCardsAngle), cardsDistanceFromImage))).current
    const playerCardsY = useRef(Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(playerCardsAngle), cardsDistanceFromImage))).current

    result.push({
      playerImage: { x: playerImageX, y: playerImageY },
      playerBadge: { x: playerBadgeX, y: playerBadgeY },
      playerCards: { x: playerCardsX, y: playerCardsY },
    })
  }

  // setTimeout(() => {
  //   Animated.timing(seatShift, {
  //     toValue: -1,
  //     duration: 25000,
  //     useNativeDriver: true,
  //   }).start()
  // }, 5000)

  return result
}
