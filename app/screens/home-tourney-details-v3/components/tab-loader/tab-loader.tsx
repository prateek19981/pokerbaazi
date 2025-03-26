import { LoadProgressV2 } from '@components'
import React, { FC } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})

export const TabLoader: FC = () => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={false} absoluteCenter={false} showLoaderText={false} />
  </View>
)
