import React, { useImperativeHandle, forwardRef, ForwardedRef, useRef } from 'react'
import { AnimatedCircularProgress, AnimatedCircularProgressProps } from 'react-native-circular-progress'

export interface CircularProgressRef {
    setNativeProps?: (nativeProps: object) => void;
    animate?: (value: number) => void;
}

export const CircularProgress = forwardRef((props: AnimatedCircularProgressProps, ref: ForwardedRef<CircularProgressRef>) => {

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
