import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { RunMeterProps } from './run-meter.props'
import { View } from 'react-native'
import { CustomImageBackground, ReanimatedCustomImage } from '../../custom-native-components'
import { images } from '@utils'
import { RUN_METER_CIRCULAR_BG_RATIO, RUN_METER_CIRCULAR_NEEDLE_RATIO, styles } from './run-meter.styles'
import { CircularProgress, CircularProgressRef } from '@components'
import { colors } from '@theme'
import { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { withAnchorPointWorklet } from '@baazi-games/rn-utils-anchor-point'

const AnimDuration = 350

const runMeterValues = [0.333, 0.667, 1, 1.333, 1.667]

const mapBetween = (currentNum, minAllowed, maxAllowed, min, max) => {
  return ((maxAllowed - minAllowed) * (currentNum - min)) / (max - min) + minAllowed
}

const getPercentageValue = (runMeterValue: number) => {
  if (runMeterValue > runMeterValues[4]) {
    return 100
  } else if (runMeterValue <= runMeterValues[0]) {
    return 0.1
  } else {
    return mapBetween(runMeterValue, 0, 100, runMeterValues[0], runMeterValues[4])
  }
}

const RunMeterCircularComponent = (props: RunMeterProps) => {
  const { runMeterValue = 1, width = 300, animationDuration = AnimDuration, delay } = props

  const progressRef = useRef<CircularProgressRef>(null)
  const needleRotate = useSharedValue<number>(0, true)

  const runMeterBgImageStyle = useMemo(() => {
    return { width, height: width / RUN_METER_CIRCULAR_BG_RATIO }
  }, [width])

  const runMeterNeedleImageStyle = useMemo(() => {
    const height = runMeterBgImageStyle.height / 1.5
    return { height, width: height * RUN_METER_CIRCULAR_NEEDLE_RATIO, left: -(height / 40), top: height / 9 }
  }, [runMeterBgImageStyle])

  const needleStyle = useAnimatedStyle(() => {
    const rotate = interpolate(needleRotate.value, runMeterValues, [-90, -45, 0, 45, 90], Extrapolation.CLAMP)
    const transform = {
      transform: [{ perspective: 400 }, { rotateZ: `${rotate}deg` }],
    }
    const finalTransform = withAnchorPointWorklet(
      transform,
      { x: 0.5, y: 1 },
      { width: runMeterNeedleImageStyle.width, height: runMeterNeedleImageStyle.height },
    )
    return {
      transform: finalTransform.transform,
    }
  }, [runMeterNeedleImageStyle])

  const animateNeedle = useCallback(() => {
    progressRef.current?.animate(getPercentageValue(runMeterValue), animationDuration)
    needleRotate.value = withTiming(runMeterValue, { duration: animationDuration })
  }, [runMeterValue, animationDuration])

  useEffect(() => {
    let timer = null
    if (delay) {
      timer = setTimeout(animateNeedle, delay)
    } else {
      animateNeedle()
    }

    return () => {
      clearTimeout(timer)
    }
  }, [delay, runMeterValue])

  return (
    <View style={styles.Container}>
      <View style={[styles.ProgressContainer, { top: width / 11 }]}>
        <CircularProgress
          ref={progressRef}
          size={width / 3.4}
          width={width / 3.4}
          value={0}
          tintColor={colors.palette.green1D}
          backgroundColor={colors.palette.transparent}
          arcSweepAngle={180}
        />
      </View>
      <CustomImageBackground source={images.image_run_meter_circular_bg} style={[styles.RunMeterBgImage, runMeterBgImageStyle]}>
        <ReanimatedCustomImage
          source={images.image_run_meter_circular_needle}
          style={[styles.RunMeterNeedleImage, runMeterNeedleImageStyle, needleStyle]}
        />
      </CustomImageBackground>
    </View>
  )
}

export const RunMeterCircular = memo(RunMeterCircularComponent)
