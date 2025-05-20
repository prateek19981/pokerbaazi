import { colors } from '@theme'
import React, { FC, PropsWithChildren } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from '../psl-home.styles'
import { ViewStyle } from 'react-native'

const GRADIENT_PROPS = {
  colors: [colors.palette.blueABC, colors.palette.blueD5E],
  locations: [0.13, 0.99],
  useAngle: true,
  angle: 268
}

interface IRankWrapperProps {
  containerStyle?: ViewStyle
}
const PSLRankGradient: FC<PropsWithChildren<IRankWrapperProps>> = ({ children, containerStyle }) => <LinearGradient style={[styles.GradientWrap, containerStyle]} {...GRADIENT_PROPS}>{children}</LinearGradient>

export const PSLRankWrapper = React.memo(PSLRankGradient)
