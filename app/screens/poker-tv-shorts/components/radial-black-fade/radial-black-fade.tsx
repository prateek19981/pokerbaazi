// RadialBlackFade.tsx

import { CustomView } from '@components'
import { StyleSheet } from 'react-native'
import React from 'react'
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg'

export const RadialBlackFade: React.FC = React.memo(() => (
  <CustomView style={styles.ContainerView}>
    <Svg height="100%" width="100%">
      <Defs>
        <RadialGradient id="grad" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
          <Stop offset="0%" stopColor="#000" stopOpacity="1" />
          <Stop offset="40%" stopColor="#000" stopOpacity="0.9" />
          <Stop offset="100%" stopColor="#000" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
    </Svg>
  </CustomView>
))

export const styles = StyleSheet.create({ ContainerView: { height: '100%', aspectRatio: 1 } })
