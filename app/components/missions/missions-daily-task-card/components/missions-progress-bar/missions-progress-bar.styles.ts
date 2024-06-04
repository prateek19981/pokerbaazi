import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ProgressContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 16,
    alignItems: 'center'
  } as ViewStyle,

  ProgressBarContainer: {
    flex: 1
  } as ViewStyle,

  ProgressBar: {
    height: 12,
    borderWidth: 1,
    borderColor: colors.palette.greyD3D,
    backgroundColor: colors.palette.greyF2,
    borderRadius: 35,
    marginTop: 6,
  } as ViewStyle,

  ProgressBarFill: {
    height: '100%',
    backgroundColor: colors.palette.yellowF7,
    borderTopStartRadius: 6,
    borderBottomStartRadius: 6
  } as ViewStyle,

  ProgressTextContainer: {
    position: 'absolute',
    borderWidth: 0.5,
    borderColor: colors.palette.yellowF7,
    backgroundColor: colors.palette.redF9F4,
    borderRadius: 4,
    padding: 4,
  } as ViewStyle,

  ProgressText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
  } as TextStyle,

  MissionProgressText: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    marginLeft: 10,
  } as TextStyle,
})
