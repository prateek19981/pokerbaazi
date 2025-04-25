import React, { JSX } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '@constants'
import { LoadProgressV2 } from '@components'

export const styles = StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    marginTop: HEADER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})

export const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={false} absoluteCenter={false} showLoaderText={true} />
  </View>
)
