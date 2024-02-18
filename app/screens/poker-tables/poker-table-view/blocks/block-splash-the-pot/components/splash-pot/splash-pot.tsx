import { getImage } from '@assets'
import { withAnchorPointWorklet } from '@baazi-games/rn-utils-anchor-point'
import { Point as AnchorPoint, Size as AnchorPointSize } from '@baazi-games/rn-utils-anchor-point/src/anchor-point.props.ts'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomFastText, ReanimatedCustomImage } from '@components'
import { addCommasToNumber } from '@utils'
import React, { ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { TransformsStyle, View } from 'react-native'
import Reanimated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { PlayerPoints } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { TimelineConstants } from '../../block-splash-the-pot'
import { ISplashData } from '../splash-animation/splash-animation.props.ts'
import { SPLASH_POT_HEIGHT_OFFSET } from '../splash-the-pot-animation-lottie/splash-the-pot-animation-lottie'
import { IMAGE_RATIO, IMAGE_SIZE, styles } from './splash-pot.styles'

const ThrowRange = [0, 1]

interface SplashPotProps {
  winnerSeatId?: number | string
  points?: PlayerPoints
  splashData: ISplashData
  onSplashPotLoad: () => void
  reset: () => void | null
}

interface Coordinates {
  type: string
  pointX: number
  pointY: number
}

const SplashPotComponent: React.FunctionComponent<SplashPotProps> = (props) => {
  const { winnerSeatId, points, onSplashPotLoad, reset = () => {}, splashData } = props

  const move = useSharedValue<number>(0, true)
  const coordinates = useSharedValue<Coordinates>({ type: '', pointX: 0, pointY: 0 })

  const isDroppedSplashAmount = winnerSeatId === undefined || winnerSeatId === ''

  const finishSplash = useCallback(() => {
    if (!points || isDroppedSplashAmount) return

    const coords = getPointCoordinates(points.seats[winnerSeatId]?.params?.value, points.seats[winnerSeatId]?.seatShiftTimeline)
    coordinates.value = {
      type: 'moving',
      pointX: coords.translateX,
      pointY: coords.translateY - SPLASH_POT_HEIGHT_OFFSET,
    }

    move.value = withTiming(1, { duration: TimelineConstants.ThrowTravel }, () => {
      if (reset) {
        runOnJS(reset)()
      }
    })
  }, [isDroppedSplashAmount])

  const suitcaseAnimatedStyle = useAnimatedStyle(() => {
    let translateX = 0
    let translateY = 0

    if (coordinates?.value?.type === 'moving' && !isDroppedSplashAmount) {
      const x = coordinates.value?.pointX || 0
      const y = coordinates.value?.pointY || 0
      translateX = interpolate(move.value, ThrowRange, [0, x])
      translateY = interpolate(move.value, ThrowRange, [0, y])
    }

    return {
      opacity: 1 - move.value,
      transform: [
        { translateX },
        { translateY },
      ],
    }

  }, [])

  const imageStyle = useAnimatedStyle(() => {
    const scale = interpolate(move.value, [0, 0.5, 1], [1, 1.7, 0])
    return {
      transform: [
        { scale: scale },
      ]
    }
  })

  useEffect(() => {
    if (!isDroppedSplashAmount) {
      finishSplash()
    } else {
      move.value = withTiming(0, { duration: 10 })
    }
  }, [isDroppedSplashAmount])

  const onLoad = useCallback(() => {
    if (isDroppedSplashAmount) {
      onSplashPotLoad()
    }
  }, [isDroppedSplashAmount])

  return (
    <Reanimated.View style={[styles.SplashPotContainer, suitcaseAnimatedStyle]} onLayout={onLoad}>
      <ReanimatedCustomImage contentFit={'contain'} style={[styles.SplashPot, imageStyle]} source={getImage(splashData?.isMegaSplash ? 'mega_splash_pot' : 'splash_pot')} />
      <View style={[styles.SplashAmountContainer, splashData?.isMegaSplash && styles.MegaSplashAmountContainer]}>
        <View style={styles.SplashAmountTextContainer}>
          <CustomFastText style={styles.SplashAmount}>{addCommasToNumber(splashData?.dropAmount || 0)}</CustomFastText>
        </View>
      </View>
    </Reanimated.View>
  )
}

const SplashPot = memo(SplashPotComponent)

export interface ISplashPotWrapperRef {
  setWinnerSeatIds: (seatIds: number[] | string[]) => void
}

interface ISplashPotWrapperProps {
  points?: PlayerPoints
  splashData: ISplashData
  onSplashPotLoad: () => void
  reset: () => void
}

const anchorPointSize: AnchorPointSize = { height: IMAGE_SIZE * IMAGE_RATIO, width: IMAGE_SIZE }
const anchorPoint: AnchorPoint = { x: 0.5, y: 1.3 }

const SplashPotWrapperComponent = forwardRef((props: ISplashPotWrapperProps, ref: ForwardedRef<ISplashPotWrapperRef>) => {

  const { points, onSplashPotLoad, reset, splashData } = props

  const [winnerSeatIds, setWinnerSeatIds] = useState<number[] | string[]>([])
  const splashPot = useSharedValue<number>(0, true)

  const splashWrapperAnimatedStyle = useAnimatedStyle(() => {
    const transform: TransformsStyle = {
      transform: [
        { scale: splashPot.value },
        { translateY: (1 - splashPot.value) * (100 * Device.tableScale) }
      ]
    }

    return {
      opacity: splashPot.value,
      ...withAnchorPointWorklet(transform, anchorPoint, anchorPointSize)
    }
  })

  useImperativeHandle(ref, () => ({ setWinnerSeatIds }))

  useEffect(() => {
    if (winnerSeatIds?.length) {
      splashPot.value = withTiming(1, { duration: 300 })
    } else {
      splashPot.value = withTiming(0, { duration: 10 })
    }
  }, [winnerSeatIds])

  if (!winnerSeatIds?.length || !splashData) {
    return null
  }

  return (
    <View pointerEvents="none" style={styles.Container}>
      <Reanimated.View style={[styles.SplashDropWrapper, splashWrapperAnimatedStyle]} pointerEvents={'none'}>
        {winnerSeatIds.map((winnerSeatId: string | number) => (
          <SplashPot
            key={winnerSeatId}
            winnerSeatId={winnerSeatId}
            splashData={splashData}
            points={points}
            reset={reset}
            onSplashPotLoad={onSplashPotLoad}
          />
        ))}
      </Reanimated.View>
    </View>
  )
})

export const SplashPotWrapper = memo(SplashPotWrapperComponent)
