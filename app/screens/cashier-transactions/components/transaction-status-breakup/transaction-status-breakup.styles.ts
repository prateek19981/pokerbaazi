import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ViewStatusInnerContainer: {
    marginTop: 14,
    paddingHorizontal: 15,
    paddingBottom: 2,
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  }as ViewStyle,

  StatusCircleContainer: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: colors.palette.grey,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircleContainerActive: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircle: {
    backgroundColor: colors.palette.grey,
    height: 5,
    width: 5,
    borderRadius: 3
  } as ViewStyle,

  StatusCircleActive: {
    backgroundColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    height: 6,
    width: 6,
    borderRadius: 3
  } as ViewStyle,

  DashedLineContainer: {
    width: 10,
    alignItems: 'center'
  } as ViewStyle,

  DashedLine: {
    height: 6,
    width: 1,
    backgroundColor: colors.palette.grey,
  } as ViewStyle,

  LabelTextContainer: {
    marginLeft: 8,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  } as ViewStyle,

  LabelText: {
    fontSize: 14,
    color: colors.palette.inverseBlackWhiteColor,
    top: -5
  } as ViewStyle,

  LabelTextActive: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    top: -5
  } as ViewStyle,

  SubLabelText: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    top: -5
  } as ViewStyle,
})
