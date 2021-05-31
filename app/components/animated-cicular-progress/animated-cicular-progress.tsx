import React, { useImperativeHandle, forwardRef, ForwardedRef, useRef } from 'react'
import { AnimatedCircularProgress, AnimatedCircularProgressProps } from 'react-native-circular-progress'

export interface CustomAnimatedCircularProgressRef {
    setNativeProps?: (nativeProps: object) => void;
    animate?: (value: number) => void;
}

export interface CustomAnimatedCircularProgressProps extends AnimatedCircularProgressProps {}

export const CustomAnimatedCircularProgress = forwardRef((props: CustomAnimatedCircularProgressProps, ref: ForwardedRef<CustomAnimatedCircularProgressRef>) => {

  const progressRef = useRef(null)

  const setNativeProps = (nativeProps: any) => {
    progressRef.current && progressRef.current.setNativeProps(nativeProps)
  }

  const animate = (value: number) => {
    progressRef.current && progressRef.current.animate(value)
  }

  useImperativeHandle(ref, () => ({ setNativeProps, animate }))

  return <AnimatedCircularProgress ref={progressRef} {...props} />

})
