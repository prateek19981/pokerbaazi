import { Lotties } from '@assets'
import { useStores } from '@models'
import { randomNumberGenerator } from '@utils'
import React, { FC, memo, useMemo } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { useTheme } from '../../../app/theme'
import { CustomLottieView } from '../custom-lottie-view'
import { CustomFastText } from '../custom-native-components'

import { makeStyles } from './load-progress-v2.styles'

interface ILoadProgressV2Props {
  absoluteCenter?: boolean
  containerStyle?: StyleProp<ViewStyle>
  isForceDark?: boolean
  showLoaderText?: boolean
  showCustomLoaderMessage?: boolean
  customLoaderText?: string
  loaderTextStyle?: StyleProp<TextStyle>
}

const LoadProgressV2Component: FC<ILoadProgressV2Props> = (props) => {
  const {
    absoluteCenter = false,
    containerStyle,
    isForceDark = false,
    showLoaderText = true,
    showCustomLoaderMessage = false,
    customLoaderText = '',
    loaderTextStyle
  } = props

  const { colors, isDark: isDarkTheme } = useTheme()
  const isDark = isForceDark ? true : isDarkTheme
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const loaderText: string = useMemo((): string => {
    if (!showLoaderText) {
      return ''
    }
    if (showCustomLoaderMessage && customLoaderText) {
      return customLoaderText
    }
    const loaderMessages = store.AppStaticConfigStore.loaderConfig?.loaderMessages || []
    let message: string = 'Loading...'
    if (loaderMessages?.length) {
      const randomIndex = randomNumberGenerator(0, loaderMessages.length - 1)
      message = String(loaderMessages[randomIndex])
    }
    return message
  }, [showCustomLoaderMessage, customLoaderText, showLoaderText])

  return (
    <View style={[absoluteCenter ? styles.AbsoluteCenter : styles.Container, containerStyle]}>
      <CustomLottieView autoPlay={true} loop={true} speed={2} source={Lotties.LoaderV2Blue} style={styles.LoaderLottie} />
      {loaderText ? <CustomFastText style={[styles.LoadingText, loaderTextStyle]}>{loaderText}</CustomFastText> : null}
    </View>
  )
}

export const LoadProgressV2 = memo(LoadProgressV2Component)
