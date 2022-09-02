import React, { useImperativeHandle, forwardRef, ForwardedRef, useRef, useState, MutableRefObject } from 'react'
import RNCircularProgress from 'react-native-circular-progress-indicator'
import { CircularProgressBaseProps } from 'react-native-circular-progress-indicator/lib/typescript/types'

import { colors } from '@theme'

export interface CircularProgressRef {
    setNativeProps?: MutableRefObject<(nativeProps: any) => any>
    animate?: (value: number) => void;
}

interface CircularProgressProps extends CircularProgressBaseProps {
  maxValue?: number
  size?: number
  width?: number
  backgroundColor?: string
  tintColor?: string
  showProgressValue?: boolean
}

export const CircularProgress = forwardRef((props:CircularProgressProps, ref: ForwardedRef<CircularProgressRef>) => {

  const {
    size,
    width,
    backgroundColor,
    tintColor,
    value,
    maxValue = 100,
    duration = 1000,
    showProgressValue = false,
    ...rest
  } = props

  const [fill, setFill] = useState(value)

  const progressRef = useRef(null)

  const setNativeProps = useRef((nativeProps: any) => progressRef.current?.setNativeProps(nativeProps))

  const animate = useRef((value: number) => setFill(Math.round(value))).current

  useImperativeHandle(ref, () => ({ setNativeProps, animate }))

  return (
    <RNCircularProgress
      maxValue={maxValue}
      value={fill}
      ref={progressRef}
      radius={size}
      title={''}
      duration={duration}
      progressValueColor={colors.palette.blue06}
      inActiveStrokeColor={backgroundColor}
      activeStrokeColor={tintColor}
      inActiveStrokeWidth={width}
      activeStrokeWidth={width}
      showProgressValue={showProgressValue}
      {...rest}
    />
  )

})
