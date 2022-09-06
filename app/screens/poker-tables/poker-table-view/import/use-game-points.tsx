import React, { MutableRefObject, useRef } from 'react'
import { Animated, Easing, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors } from '@theme'
import { CustomText } from '@components'

const styles = StyleSheet.create({

  baseStyle: {
    zIndex: 100,
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.whiteFF,
    alignItems: 'center',
  } as ViewStyle,

  textStyle: {
    lineHeight: 16,
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle
})

const getDistanceBetweenPoints = (x1: number, y1: number, x2: number, y2: number) => {
  return Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2))
}

const getEllipseDimensions = (a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.50) => {
  let x0 = 0
  let y0 = b

  const points = [{
    stepLength: 0,
    coordinatePoint: { x: centerX + x0, y: centerY + y0 },
  }]
  let totalLength = 0
  for (let angle = 90 - anglePrecision; angle >= 0; angle -= anglePrecision) {
    const x = a * Math.cos(angle * Math.PI / 180)
    const y = b * Math.sin(angle * Math.PI / 180)
    const stepLength = getDistanceBetweenPoints(x0, y0, x, y)
    totalLength += stepLength
    x0 = x
    y0 = y
    points.push({
      stepLength,
      coordinatePoint: { x: centerX + x0, y: centerY + y0 },
    })
  }
  return {
    totalLength: Math.round(totalLength),
    points,
  }
}

const getEllipseCoordinates = (ellipseInfo: any, step: number, centerX = 0, centerY = 0, mirrorX: boolean, mirrorY: boolean, offset = 0) => {
  const points = []
  let length = 0
  let i = 0
  let currentStep = 0
  while (length <= ellipseInfo.totalLength - offset && i < ellipseInfo.points.length) {
    const currentPoint = ellipseInfo.points[i]
    currentStep += currentPoint.stepLength
    if (currentStep >= step) {
      const x = (centerX + currentPoint.coordinatePoint.x) * (mirrorX ? -1 : 1)
      const y = (centerY + currentPoint.coordinatePoint.y) * (mirrorY ? -1 : 1)
      points.push({ x, y })
      currentStep -= step
    }
    length += currentPoint.stepLength
    i++
  }
  return points
}

const getLineCoordinates = (xs: number, ys: number, xl: number, yl: number, step: number, distance: number, offset = 0, isReverse: boolean) => {
  const points = []

  if (xl === xs) {
    while (Math.round(offset) < distance) {
      const x = xs
      const y = ys + (isReverse ? -offset : offset)
      points.push({ x, y })
      offset += step
    }
  } else {
    while (Math.round(offset) < distance) {
      const t = (offset) / distance
      const tx = ((1 - t) * xs + t * xl)
      const ty = ((1 - t) * ys + t * yl)
      points.push({ x: tx, y: ty })
      offset += step
    }
  }
  return points
}

const getEllipsePoints = (a1: number, b1: number, a2: number, b2: number, distance: number, factor = 1, numberOfPoints = 1000) => {
  a1 = a1 * factor
  b1 = b1 * factor
  a2 = a2 * factor
  b2 = b2 * factor
  distance = distance * factor

  const verticalOffset = distance / 2
  const topEllipse = getEllipseDimensions(a1, b1, 0, verticalOffset - b1)
  const bottomEllipse = getEllipseDimensions(a2, b2, 0, verticalOffset - b2)
  const lineLength = Math.round(getDistanceBetweenPoints(a1, 0, a2, distance))
  const perimeter = (topEllipse.totalLength * 2) + (bottomEllipse.totalLength * 2) + (lineLength * 2)
  const step = perimeter / numberOfPoints
  const points = []

  let offset = 0
  const topRightCorner = getEllipseCoordinates(topEllipse, step, 0, b1, false, true)

  offset = (step - (topEllipse.totalLength - offset) % step) % step
  const rightSide = getLineCoordinates(a1, -verticalOffset, a2, verticalOffset, step, distance, offset, false)

  offset = (step - (lineLength - offset) % step) % step
  const bottomRightCorner = getEllipseCoordinates(bottomEllipse, step, 0, b2, false, false, offset).reverse()

  offset = 0
  const bottomLeftCorner = getEllipseCoordinates(bottomEllipse, step, 0, b2, true, false, offset)

  offset = (step - (bottomEllipse.totalLength - offset) % step) % step
  const leftSide = getLineCoordinates(-a2, verticalOffset, -a1, -verticalOffset, step, distance, offset, true)

  offset = (step - (lineLength - offset) % step) % step
  const topLeftCorner = getEllipseCoordinates(topEllipse, step, 0, b1, true, true, offset).reverse()

  points.push(
    { x: 0, y: -(b1 + verticalOffset) },
    ...topRightCorner,
    ...rightSide,
    ...bottomRightCorner,
    { x: 0, y: (b2 + verticalOffset) },
    ...bottomLeftCorner,
    ...leftSide,
    ...topLeftCorner,
  )

  const pointsFactor = numberOfPoints / 1000
  return { points, pointsFactor }
}

const getLayout = (type: 'seats'|'dealer'|'chips', { points, pointsFactor }) => {
  let layout
  const l = points.length
  const halfPoint = Math.round(l / 2)

  if (type === 'dealer') {
    layout = {
      2: [halfPoint + (50 * pointsFactor), Math.ceil(l - 50 * pointsFactor)],
      3: [halfPoint + (50 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.floor(105 * pointsFactor)],
      4: [halfPoint + (50 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(105 * pointsFactor)],
      5: [halfPoint + (50 * pointsFactor), Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 60 * pointsFactor), Math.floor(60 * pointsFactor), Math.floor(360 * pointsFactor)],
      6: [halfPoint + (50 * pointsFactor), Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(105 * pointsFactor), Math.floor(360 * pointsFactor)],
      7: [halfPoint + (50 * pointsFactor), Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 325 * pointsFactor), Math.ceil(l - 60 * pointsFactor), Math.floor(60 * pointsFactor), Math.floor(325 * pointsFactor), Math.floor(400 * pointsFactor)],
      8: [halfPoint + (50 * pointsFactor), Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 325 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(105 * pointsFactor), Math.floor(325 * pointsFactor), Math.floor(400 * pointsFactor)],
    }
  }
  else if (type === 'chips') {
    layout = {
      2: [halfPoint, 0],
      3: [halfPoint, Math.ceil(l - 90 * pointsFactor), Math.floor(90 * pointsFactor)],
      4: [halfPoint, Math.ceil(l - 90 * pointsFactor), 0, Math.floor(90 * pointsFactor)],
      5: [halfPoint, Math.ceil(l - 370 * pointsFactor), Math.ceil(l - 65 * pointsFactor), Math.floor(65 * pointsFactor), Math.floor(370 * pointsFactor)],
      6: [halfPoint, Math.ceil(l - 370 * pointsFactor), Math.ceil(l - 90 * pointsFactor), 0, Math.floor(90 * pointsFactor), Math.floor(370 * pointsFactor)],
      7: [halfPoint, Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 330 * pointsFactor), Math.ceil(l - 65 * pointsFactor), Math.floor(65 * pointsFactor), Math.floor(330 * pointsFactor), Math.floor(400 * pointsFactor)],
      8: [halfPoint, Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 330 * pointsFactor), Math.ceil(l - 90 * pointsFactor), 0, Math.floor(90 * pointsFactor), Math.floor(330 * pointsFactor), Math.floor(400 * pointsFactor)],
    }
  }
  else {
    // IMPORTANT: These values were precisely picked according to https://moonshinetechnology.atlassian.net/browse/PB-1097
    // Do not change unless agreed with Avneet.
    layout = {
      2: [halfPoint, 0],
      3: [halfPoint, Math.ceil(l - 155 * pointsFactor), Math.floor(155 * pointsFactor)],
      4: [halfPoint, Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor)],
      5: [halfPoint, Math.ceil(l - 300 * pointsFactor), Math.ceil(l - 115 * pointsFactor), Math.floor(115 * pointsFactor), Math.floor(300 * pointsFactor)],
      6: [halfPoint, Math.ceil(l - 300 * pointsFactor), Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor), Math.floor(300 * pointsFactor)],
      7: [halfPoint, Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 270 * pointsFactor), Math.ceil(l - 115 * pointsFactor), Math.floor(115 * pointsFactor), Math.floor(270 * pointsFactor), Math.floor(360 * pointsFactor)],
      8: [halfPoint, Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 270 * pointsFactor), Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor), Math.floor(270 * pointsFactor), Math.floor(360 * pointsFactor)],
    }
  }

  return { points, layout }
}

const getAoFLayout = (type: 'seats'|'dealer'|'chips', { points, pointsFactor }) => {
  let layout
  const l = points.length
  const halfPoint = Math.round(l / 2)

  if (type === 'dealer') {
    layout = {
      2: [halfPoint + (50 * pointsFactor), Math.ceil(l - 50 * pointsFactor)],
      3: [halfPoint + (50 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.floor(105 * pointsFactor)],
      4: [halfPoint + (50 * pointsFactor), Math.ceil(l - 200 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(200 * pointsFactor)],
      5: [halfPoint + (50 * pointsFactor), Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 60 * pointsFactor), Math.floor(60 * pointsFactor), Math.floor(360 * pointsFactor)],
      6: [halfPoint + (50 * pointsFactor), Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(105 * pointsFactor), Math.floor(360 * pointsFactor)],
      7: [halfPoint + (50 * pointsFactor), Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 325 * pointsFactor), Math.ceil(l - 60 * pointsFactor), Math.floor(60 * pointsFactor), Math.floor(325 * pointsFactor), Math.floor(400 * pointsFactor)],
      8: [halfPoint + (50 * pointsFactor), Math.ceil(l - 400 * pointsFactor), Math.ceil(l - 325 * pointsFactor), Math.ceil(l - 105 * pointsFactor), Math.ceil(l - (50 * pointsFactor)), Math.floor(105 * pointsFactor), Math.floor(325 * pointsFactor), Math.floor(400 * pointsFactor)],
    }
  }

  return { points, layout }
}

export interface AnimatedPoint {
  x: Animated.Value
  y: Animated.Value
  seatIndex?: number
}
interface ThrowingObjectConfig {
  fromSeatIndex: number
  toSeatIndex: number
  speed?: number
  duration?: number
}
export interface PlayerPoints {
  initialize: (numberOfSeats: number, numberOfCards: number, numberOfPoints: number, isAoF: boolean) => void,

  shiftSeats?: (seatId: number, animationDuration?: number, viaCenter?: boolean, tableShifting?: boolean) => void,
  shiftPoint?: (seatId: number, point: AnimatedPoint) => void,
  moveThrowingObject?: (throwingObjectConfig: ThrowingObjectConfig, onComplete? : (...args) => void) => void,
  resetThrowingObject?: (seatId: number) => void,

  renderTestPoints?: () => JSX.Element,
  renderPerimeterPoints?: () => JSX.Element,

  bank?: AnimatedPoint,
  numberOfSeats?: number,
  numberOfCards?: number,

  seatOffset?: Animated.Value,
  seatOpacity?: Animated.Value,

  seats?: AnimatedPoint[],
  playerImages?: AnimatedPoint[],
  playerBadges?: AnimatedPoint[],
  playerSeats?: AnimatedPoint[],
  playerCards?: AnimatedPoint[],
  playerChips?: AnimatedPoint[],
  playerChatBubbles?: AnimatedPoint[],
  playerChatBubblesDownArrow?: AnimatedPoint[],
  throwObjects?: AnimatedPoint[],

  timing?: AnimatedPoint[],
  winner?: AnimatedPoint[],
  dealer?: AnimatedPoint[],
  pots?: AnimatedPoint[],
}

const initialize = function(ref: MutableRefObject<PlayerPoints>, numberOfSeats: number, numberOfCards: number, numberOfPoints: number, isAoF: boolean) {

  const bank: AnimatedPoint = {
    x: new Animated.Value(0),
    y: new Animated.Value(-136 * Device.tableScale),
  }
  const { points, layout } = getLayout('seats', getEllipsePoints(145, 140, 150, 110, 210, Device.tableScale, numberOfPoints))
  const { points: chipsPoints, layout: chipsLayout } = getLayout('chips', getEllipsePoints(85, 80, 75, 70, 170, Device.tableScale, numberOfPoints))

  const { points: dealerPoints, layout: dealerLayout } = isAoF ? getAoFLayout('dealer', getEllipsePoints(130, 80, 100, 100, 200, Device.tableScale, numberOfPoints))
    : getLayout('dealer', getEllipsePoints(135, 110, 110, 120, 220, Device.tableScale, numberOfPoints))
  const playerPoints = layout[numberOfSeats]
  const midPoint = Math.floor(numberOfSeats / 2)

  const playerIndexOutputRange = []
  for (let i = 0; i < playerPoints.length * 2; i++) {
    playerIndexOutputRange.push(playerPoints[(playerPoints.length + i - midPoint) % playerPoints.length] + (numberOfPoints * (i >= (playerPoints.length) ? 1 : 0)))
  }

  let seatShift = 0

  // 0 => center
  // 1 => on perimeter
  const seatRadius = new Animated.Value(1)
  const seatOffset = new Animated.Value(0)

  const createSeatBoundPositions = () => {
    const seats = []
    const playerImages = []
    const objects = []
    const throwObjects = []
    const chips = []
    const playerChips = []

    const updateSeatPositions = function() {
      seats.forEach((seat, index) => {
        const seatIndex = (seatShift + index) % playerPoints.length
        const seatValue = playerPoints[seatIndex]

        seat.x.setValue(points[seatValue].x)
        seat.y.setValue(points[seatValue].y)

        const object = objects[index]
        object.x.setValue(points[seatValue].x)
        object.y.setValue(points[seatValue].y)

        const chip = chips[index]
        chip.x.setValue(chipsPoints[chipsLayout[numberOfSeats][seatIndex]].x)
        chip.y.setValue(chipsPoints[chipsLayout[numberOfSeats][seatIndex]].y)

      })

      ref.current.timing.forEach((point) => {
        const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
        const seatValue = playerPoints[seatIndex]
        point.x.setValue(points[seatValue].x)
        point.y.setValue(points[seatValue].y)
      })

      ref.current.winner.forEach((point) => {
        const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
        const seatValue = playerPoints[seatIndex]
        point.x.setValue(points[seatValue].x)
        point.y.setValue(points[seatValue].y)
      })

      ref.current.dealer.forEach((point) => {
        const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
        const seatValue = dealerLayout[numberOfSeats][seatIndex]
        point.x.setValue(dealerPoints[seatValue].x)
        point.y.setValue(dealerPoints[seatValue].y)
      })

      seatOffset.setValue(seatShift)

      // DO NOT REMOVE THIS, REMOVING THIS IS CAUSING MAX CALL STACK ERROR
      Animated.timing(seatRadius, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true,
      }).start()

    }

    const shiftSeats = function(seatId, animationDuration = 500, viaCenter = true, tableShifting = false) {
      const newSeatShift = (playerPoints.length - seatId) % playerPoints.length
      if (seatShift !== newSeatShift || tableShifting) {
        seatShift = newSeatShift
        if (animationDuration) {
          if (viaCenter) {
            Animated.timing(seatRadius, {
              toValue: 0,
              duration: animationDuration / 2,
              useNativeDriver: true,
              easing: Easing.in(Easing.sin)

            }).start(() => {

              updateSeatPositions()

              Animated.timing(seatRadius, {
                toValue: 1,
                duration: animationDuration / 2,
                useNativeDriver: true,
                easing: Easing.out(Easing.sin)
              }).start()

            })
          } else {
            const seatAnimations = []
            const floatingAnimations = []
            const animationConfig = { duration: animationDuration, useNativeDriver: true, easing: Easing.inOut(Easing.sin) }
            seats.forEach((seat, index) => {
              const seatIndex = (seatShift + index) % playerPoints.length
              const seatValue = playerPoints[seatIndex]
              const chip = chips[index]
              seatAnimations.push(
                Animated.timing(seat.x, { ...animationConfig, toValue: points[seatValue].x }),
                Animated.timing(seat.y, { ...animationConfig, toValue: points[seatValue].y }),
                Animated.timing(chip.x, { ...animationConfig, toValue: chipsPoints[chipsLayout[numberOfSeats][seatIndex]].x }),
                Animated.timing(chip.y, { ...animationConfig, toValue: chipsPoints[chipsLayout[numberOfSeats][seatIndex]].y }))
            })
            ref.current.timing.forEach((point) => {
              const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
              const seatValue = playerPoints[seatIndex]
              floatingAnimations.push(
                Animated.timing(point.x, { ...animationConfig, toValue: points[seatValue].x }),
                Animated.timing(point.y, { ...animationConfig, toValue: points[seatValue].y })
              )
            })
            ref.current.winner.forEach((point) => {
              const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
              const seatValue = playerPoints[seatIndex]
              floatingAnimations.push(
                Animated.timing(point.x, { ...animationConfig, toValue: points[seatValue].x }),
                Animated.timing(point.y, { ...animationConfig, toValue: points[seatValue].y })
              )
            })
            ref.current.dealer.forEach((point) => {
              const seatIndex = (seatShift + point.seatIndex) % playerPoints.length
              const seatValue = dealerLayout[numberOfSeats][seatIndex]
              floatingAnimations.push(
                Animated.timing(point.x, { ...animationConfig, toValue: dealerPoints[seatValue].x }),
                Animated.timing(point.y, { ...animationConfig, toValue: dealerPoints[seatValue].y })
              )
            })
            Animated.parallel([
              Animated.parallel(seatAnimations),
              Animated.parallel(floatingAnimations),
            ]).start()
          }
        } else {
          updateSeatPositions()
        }
      } else {
        updateSeatPositions()
      }
    }

    const moveThrowingObject = (throwingObjectConfig:ThrowingObjectConfig, onComplete?) => {
      const { fromSeatIndex, toSeatIndex, duration, speed } = throwingObjectConfig
      const fromSeat = (fromSeatIndex + seatShift) % playerPoints.length
      const fromSeatValue = playerPoints[fromSeat]
      const object = objects[fromSeatIndex]

      const toSeat = (toSeatIndex + seatShift) % playerPoints.length
      const toSeatValue = playerPoints[toSeat]

      const startPoint = points[fromSeatValue]
      const endPoint = points[toSeatValue]

      const distance = getDistanceBetweenPoints(startPoint.x, startPoint.y, endPoint.x, endPoint.y)

      const animationDuration = duration ?? (speed ? (distance / speed) : 0)

      if (animationDuration) {

        Animated.parallel([
          Animated.timing(object.x, {
            toValue: endPoint.x,
            duration: animationDuration,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),

          Animated.timing(object.y, {
            toValue: endPoint.y,
            duration: animationDuration,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          })
        ]).start(onComplete)

      } else {

        object.x.setValue(endPoint.x)
        object.y.setValue(endPoint.y)
        onComplete && onComplete()

      }
    }

    const resetThrowingObject = (seatId) => {
      const seatIndex = (seatId + seatShift) % playerPoints.length
      const seatValue = playerPoints[seatIndex]

      const object = objects[seatId]
      object.x.setValue(points[seatValue].x)
      object.y.setValue(points[seatValue].y)
    }

    // Loop through seat indices
    //
    for (let seatIndex = 0; seatIndex < playerPoints.length; seatIndex++) {

      // Generic base point values
      //
      const seatValue = playerPoints[seatIndex]

      // Player image
      //
      const seatX = new Animated.Value(points[seatValue].x)
      const seatY = new Animated.Value(points[seatValue].y)

      // Throw object
      //
      const emojiX = new Animated.Value(points[seatValue].y)
      const emojiY = new Animated.Value(points[seatValue].y)

      // Move chips
      //
      const chipX = new Animated.Value(chipsPoints[chipsLayout[numberOfSeats][seatIndex]].x)
      const chipY = new Animated.Value(chipsPoints[chipsLayout[numberOfSeats][seatIndex]].y)

      seats.push({ x: seatX, y: seatY })
      playerImages.push({ x: Animated.multiply(seatX, seatRadius), y: Animated.multiply(seatY, seatRadius) })

      objects.push({ x: emojiX, y: emojiY })
      throwObjects.push({ x: Animated.multiply(emojiX, seatRadius), y: Animated.multiply(emojiY, seatRadius) })

      chips.push({ x: chipX, y: chipY })
      playerChips.push({ x: Animated.multiply(chipX, seatRadius), y: Animated.multiply(chipY, seatRadius) })

    }
    return {
      shiftSeats,
      moveThrowingObject,
      resetThrowingObject,
      playerImages,
      throwObjects,
      playerChips,
      seats,
    }
  }

  const createFloatingPositions = () => {

    const createFloatingPosition = (dealer = false) => {
      // const seatIndex = new Animated.Value(0)
      const seatX = new Animated.Value(dealer ? dealerPoints[0].x : points[0].x)
      const seatY = new Animated.Value(dealer ? dealerPoints[0].y : points[0].y)

      return {
        dealer,
        point: {
          seatIndex: 0,
          x: seatX,
          y: seatY
        },
      }
    }

    const floatingPoints = [
      createFloatingPosition(false), // timing1
      createFloatingPosition(false), // winner1
      createFloatingPosition(false), // winner2
      createFloatingPosition(false), // winner3
      createFloatingPosition(true), // dealer1
      createFloatingPosition(true), // dealer2
    ].concat(
      new Array(14)
        .fill(0)
        .map(() => createFloatingPosition(false))
    )

    const shiftPoint = function(seatId, point) {
      const item = floatingPoints.find(el => el.point === point)
      if (item) {
        const seatIndex = (seatShift + seatId) % playerPoints.length
        point.seatIndex = seatId
        if (item.dealer) {
          const seatValue = dealerLayout[numberOfSeats][seatIndex]
          point.x.setValue(dealerPoints[seatValue].x)
          point.y.setValue(dealerPoints[seatValue].y)
        } else {
          const seatValue = playerPoints[seatIndex]

          point.x.setValue(points[seatValue].x)
          point.y.setValue(points[seatValue].y)
        }
      }
    }

    return {
      shiftPoint,
      timing: floatingPoints.slice(0, 2).map(item => item.point),
      winner: floatingPoints.slice(1, 4).map(item => item.point),
      dealer: floatingPoints.slice(4, 6).map(item => item.point),
      pots: floatingPoints.slice(6, 20).map(item => item.point),
    }

  }

  const renderTestPoints = function(this: PlayerPoints) {

    const colorMap = [
      { color: '#0000FF', points: this.playerImages },
      { color: '#00FF00', points: this.playerBadges },
      { color: '#FFFFFF', points: this.playerChips },
      { color: '#0000FF', points: this.dealer },
      {
        color: '#FFFFFF',
        points: [
          ...this.timing,
          ...this.winner,
        ],
      },
      { color: '#FF0000', points: this.playerCards },
    ]

    const points = []

    colorMap.map((group, i) =>
      group.points.map((point, j) => points.push(
        <Animated.View
          key={`test-point-${i}-${j}`}
          style={[styles.baseStyle, {
            backgroundColor: group.color,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
            ],
          }]}
        >
          <CustomText style={styles.textStyle}>{j}</CustomText>
        </Animated.View>),
      ),
    )
    return <>{points}</>
  }

  const renderPerimeterPoints = function(this: PlayerPoints) {
    return <>
      {
        points.map((point, index) => {
          return (<Animated.View
            key={`perimeter-point-${index}`}
            style={[styles.baseStyle, {
              backgroundColor: colors.palette.red,
              transform: [
                { translateX: point.x },
                { translateY: point.y },
              ],
            }]}
          >
            <CustomText style={styles.textStyle}>{index}</CustomText>
          </Animated.View>
          )
        })
      }
    </>
  }

  const seatBoundPositions = createSeatBoundPositions()
  const floatingPositions = createFloatingPositions()

  ref.current.bank = bank
  ref.current.numberOfSeats = numberOfSeats
  ref.current.numberOfCards = numberOfCards
  ref.current.renderTestPoints = renderTestPoints
  ref.current.renderPerimeterPoints = renderPerimeterPoints
  ref.current.shiftSeats = seatBoundPositions.shiftSeats
  ref.current.moveThrowingObject = seatBoundPositions.moveThrowingObject
  ref.current.resetThrowingObject = seatBoundPositions.resetThrowingObject

  ref.current.seats = seatBoundPositions.seats
  ref.current.playerImages = seatBoundPositions.playerImages
  ref.current.playerBadges = seatBoundPositions.playerImages
  ref.current.playerSeats = seatBoundPositions.playerImages
  ref.current.playerCards = seatBoundPositions.playerImages
  ref.current.playerChips = seatBoundPositions.playerChips
  ref.current.playerChatBubbles = seatBoundPositions.playerImages
  ref.current.throwObjects = seatBoundPositions.throwObjects

  ref.current.shiftPoint = floatingPositions.shiftPoint
  ref.current.timing = floatingPositions.timing
  ref.current.winner = floatingPositions.winner
  ref.current.dealer = floatingPositions.dealer
  ref.current.pots = floatingPositions.pots

  ref.current.seatOpacity = seatRadius
  ref.current.seatOffset = seatOffset
}

export const useGamePoints = (): PlayerPoints => {
  const points = useRef<PlayerPoints>({
    initialize: (numberOfSeats = 8, numberOfCards = 5, numberOfPoints = 500, isAoF = false) => {
      initialize(points, numberOfSeats, numberOfCards, numberOfPoints, isAoF)
    },

    renderTestPoints: () => <></>,
    renderPerimeterPoints: () => <></>,
  })
  return points.current
}
