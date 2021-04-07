import React, { ForwardedRef, forwardRef, memo, ReactNode, ReactNodeArray, Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { NativeModules } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { CustomImageRef } from '@components'

export interface HanselBaseComponentRef {
  setHanselScreenName: (hanselScreenName: string) => void
}

interface HanselBaseComponentProps {
  ref?: Ref<{HanselBaseComponentRef}>
  hanselScreenName: string
  children: ReactNode | ReactNodeArray
}

export const HanselBaseComponent: React.FunctionComponent<any> = memo(forwardRef((props: HanselBaseComponentProps, ref: Ref<HanselBaseComponentRef>) => {
  const navigation = useNavigation()
  const hanselScreenName = useRef(props.hanselScreenName || '')

  !hanselScreenName.current && console.warn('Hansel screen name is missing.')

  useEffect(() => {
    const focusListener = navigation.addListener('focus', () => {
      NativeModules.HanselRn.onSetScreen(hanselScreenName.current)
    })
    const blurListener = navigation.addListener('blur', () => {
      NativeModules.HanselRn.onUnsetScreen()
    })

    return () => {
      navigation.removeListener('focus', focusListener)
      navigation.removeListener('blur', blurListener)
      NativeModules.HanselRn.onUnsetScreen()
    }

  }, [])

  const setHanselScreenName = (hanselScreenName) => {
    hanselScreenName.current = hanselScreenName
  }

  useImperativeHandle(ref, () => ({ setHanselScreenName }))

  return (
    <>
      {props.children}
    </>
  )
}), () => true)

export const createHanselComponent = (hanselScreenName, children, ref?) => {
  return (<HanselBaseComponent ref={ref} hanselScreenName={hanselScreenName} >{children}</HanselBaseComponent>)
}
