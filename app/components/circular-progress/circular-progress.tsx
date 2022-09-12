import React, { useImperativeHandle, forwardRef, ForwardedRef, useRef, MutableRefObject } from 'react'
import { AnimatedCircularProgress, AnimatedCircularProgressProps } from 'react-native-circular-progress'

export interface CircularProgressRef {
    setNativeProps?: MutableRefObject<(nativeProps: any) => any>
    animate?: (value: number) => void;
}

interface CircularProgressProps extends AnimatedCircularProgressProps {
  maxValue?: number
  value?: number
  backgroundColor?: string
  tintColor?: string
  showProgressValue?: boolean
}

export const CircularProgress = forwardRef((props:CircularProgressProps, ref: ForwardedRef<CircularProgressRef>) => {

  const {
    size,
    value,
    maxValue = 100,
    duration = 1000,
    showProgressValue = false,
    ...rest
  } = props

  const progressRef = useRef(null)

  const setNativeProps = useRef((nativeProps: any) => progressRef.current?.setNativeProps(nativeProps))

  const animate = useRef((value: number) => progressRef.current?.animate(value)).current

  useImperativeHandle(ref, () => ({ setNativeProps, animate }))
  //
  // return (
  //   <RNCircularProgress
  //     maxValue={maxValue}
  //     value={fill}
  //     ref={progressRef}
  //     radius={size}
  //     title={''}
  //     duration={duration}
  //     progressValueColor={colors.palette.blue06}
  //     inActiveStrokeColor={backgroundColor}
  //     activeStrokeColor={tintColor}
  //     inActiveStrokeWidth={width}
  //     activeStrokeWidth={width}
  //     showProgressValue={showProgressValue}
  //     {...rest}
  //   />
  // )

  return (
    <AnimatedCircularProgress
      fill={value}
      ref={progressRef}
      size={Number(size) * 2}
      duration={duration}
      rotation={0}
      {...rest}
    />
  )
})
