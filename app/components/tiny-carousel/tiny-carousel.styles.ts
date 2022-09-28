import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  CardViewContainer: {
    width: Device.windowWidth,
    alignItems: 'center',
    borderRadius: 8,
  } as ViewStyle,

  CardView: {
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  LeaderboardView: {
    marginTop: 10,
    marginBottom: 20,
    justifyContent: 'center'
  } as ViewStyle,

  CardViewImage: {
    borderRadius: 8,
    resizeMode: "center",
    overflow: 'hidden',
    position: 'absolute',
    flex: 1,
    zIndex: 200,
  } as ImageStyle,

  CardViewGradient: {
    borderRadius: 8,
    resizeMode: "center",
    position: 'absolute',
    flex: 1,
    zIndex: 100,
  } as ViewStyle,

  PaginationContainer: {
    marginBottom: 14,
  } as ViewStyle,

})
