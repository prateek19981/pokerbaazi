import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CircleProgressContainer: { width: 140, height: 140 } as ViewStyle,
  ProgressDataContainer: { position: 'absolute', left: 0, right: 0, top: 17 } as ViewStyle,
  OverlappedProgressView: {
    position: 'absolute',
    top: 1,
  } as ViewStyle,
  EmptyProgress: {
    backgroundColor: colors.palette.black08,
    height: 4,
    borderRadius: 100
  },
  ProgressContainer: {
    height: 6,
    width: 0,
    backgroundColor: colors.palette.orangeFF9,
    top: -1,
    bottom: 0,
    right: 0,
    left: 0,
    borderRadius: 100,
    position: 'absolute'
  },

  CircleProgressInfoContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 10,
  } as ViewStyle,

  CircleProgressUpperText: {
    fontSize: 20,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  CircleProgressUpperTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey777,
    marginHorizontal: 4,
  } as TextStyle,

  CircleProgressIndicator: {
    width: 14,
    height: 14,
    borderRadius: 14,
    // marginRight: 4,
  } as ViewStyle,

  CircleProgressLabelContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    marginBottom: 6,
  } as ViewStyle,

  CenteredRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 0
  } as ViewStyle,
})
