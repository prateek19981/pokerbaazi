import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    height: '100%',
    width: '100%',
  } as ViewStyle,

  LoadingContainer: StyleSheet.absoluteFill as ViewStyle,

  LottieContainerStyle: {
    backgroundColor: colors.palette.white,
  },
  BgContainer: {
    backgroundColor: colors.screenBackgroundColorLow,
    height: '100%',
    width: '100%',
  },
  ScreenHeader: {
    justifyContent: 'center',
    marginLeft: 2,
  },
  HeaderRightImage: {
    width: 18,
    height: 18,
    tintColor: colors.palette.white,
  },
  ListFooter: {
    top: -1,
    backgroundColor: colors.palette.white,
  },

  FlatList: {
    flex: 1,
  } as ViewStyle,
})
