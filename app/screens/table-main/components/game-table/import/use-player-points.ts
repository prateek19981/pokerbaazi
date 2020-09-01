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

  // const playerValueInputRange = new Array(points.length * 2).fill(0).map((v, i) => i).filter((item, i) => i % 10 === 0)
  // const playerPointOutputRangeX = playerValueInputRange.map(v => points[(1000 + v) % 1000].x)
  // const playerPointOutputRangeY = playerValueInputRange.map(v => points[(1000 + v) % 1000].y)

  const playerValueInputRange = new Array(points.length).fill(0).map((v, i) => i)
  const playerPointOutputRangeX = playerValueInputRange.map(v => points[v].x)
  const playerPointOutputRangeY = playerValueInputRange.map(v => points[v].y)

  // console.log('playerValueInputRange: ', playerValueInputRange)
  // console.log('playerPointOutputRangeX: ', playerPointOutputRangeX)

  const PI = Math.PI

  const badgeDistanceFromImage = 20 * Device.tableScale
  const cardsDistanceFromImage = 35 * Device.tableScale
  const chipsDistanceFromImage = 75 * Device.tableScale
  const dealerDistanceFromImage = 75 * Device.tableScale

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
    const playerBadgeY = useRef(Animated.add(playerImageY, badgeDistanceFromImage)).current

    // Player cards
    //
    const playerCardsAngle = seatValue.interpolate({
      inputRange: [0, 500, 500 + 150, 1000 - 150, 999],
      outputRange: [PI, PI, 0, 0, PI],
    })
    const playerCardsX = useRef(Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(playerCardsAngle), cardsDistanceFromImage))).current
    const playerCardsY = useRef(Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(playerCardsAngle), cardsDistanceFromImage))).current

    // Player chips
    //
    const playerChipsAngle = seatValue.interpolate({
      inputRange: [0, 150, 350, 500, 650, 850, 1000],
      outputRange: [-PI / 2, PI, PI, PI / 2, 0, 0, -PI / 2],
    })
    const playerChipsX = useRef(Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(playerCardsAngle), chipsDistanceFromImage))).current
    const playerChipsY = useRef(Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(playerCardsAngle), -chipsDistanceFromImage))).current

    // Dealer icon
    //
    const playerDealerAngle = seatValue.interpolate({
      inputRange: [0, 150, 350, 500, 650, 850, 1000],
      outputRange: [-1 * PI / 3, 4 * PI / 3, 2 * PI / 3, -4 * PI / 3, -1 * PI / 3, -1 * PI / 3, PI / 3],
    })
    const playerDealerX = useRef(Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(playerCardsAngle), dealerDistanceFromImage))).current
    const playerDealerY = useRef(Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(playerCardsAngle), dealerDistanceFromImage))).current

    result.push({
      playerImage: { x: playerImageX, y: playerImageY },
      playerBadge: { x: playerBadgeX, y: playerBadgeY },
      playerCards: { x: playerCardsX, y: playerCardsY },
      playerChips: { x: playerChipsX, y: playerChipsY },
      playerDealer: { x: playerDealerX, y: playerDealerY },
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
