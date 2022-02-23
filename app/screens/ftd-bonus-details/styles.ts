import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    height: '100%',
    width: '100%',
  } as ViewStyle,

  LoadingContainer: StyleSheet.absoluteFill as ViewStyle,

  LottieContainerStyle: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 24,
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
    height: 50,
    backgroundColor: colors.palette.white,
  },
  ProgressButtonContainer: {
    marginHorizontal: 32,
    marginVertical: 16,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.green22,
  },
  ProgressButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium,
  },

  FlatList: {
    flex: 1
  } as ViewStyle

})
