import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddChipsButton: {
    borderRadius: 20,
    backgroundColor: colors.palette.blue99F,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    width: 135,
    height: 32,
    bottom: 0,
  } as ViewStyle,

  DropDownContainer: {
    paddingTop: 10,
    borderRadius: 0,
    left: 0,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  TopIconContainer: {
    marginTop: 7,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  IconContainer: {
    alignItems: 'center',
  } as ViewStyle,

  Icon: {
    borderRadius: 36,
  } as ViewStyle,

  BadgeIcon: {
    backgroundColor: colors.transparent
  } as ViewStyle,

  BadgeIconFaded: {
    backgroundColor: colors.transparent,
    opacity: 0.5
  } as ViewStyle,

  IconText: {
    textAlign: 'center',
    color: colors.palette.greyFC,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 17
  } as TextStyle,

  IconSubText: {
    color: colors.palette.greyFC,
    fontSize: 12,
    lineHeight: 14.4,
    marginLeft: 3.67
  } as TextStyle,

  IconDivider: {
    bottom: 10,
    borderColor: colors.palette.grey,
    borderWidth: 4,
    flex: 2,
    borderStyle: 'solid'
  } as ViewStyle,

  Dashed: {
    flex: 1,
    width: '70%',
    textAlignVertical: 'center',
    alignContent: 'stretch',
    bottom: 35
  } as TextStyle,

  DashedText: {
    color: colors.palette.grey,
    fontWeight: '900',
    fontFamily: fonts.medium,
  } as TextStyle,

  StartButtonWrapper: {
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    padding: 10,
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 4,
  } as ViewStyle,

  StartButtonText: {
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.5,
    color: colors.palette.white
  } as TextStyle,

  StartCourseNoteText: {
    marginTop: 12,
    alignSelf: 'center',
    fontSize: 12,
    lineHeight: 14.4,
    letterSpacing: 0.5,
    opacity: 0.6,
  } as TextStyle,

  MT8: {
    marginTop: 8
  } as ViewStyle,

  HeaderTooltipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderTooltipButtonText: {
    fontSize: 14,
    lineHeight: 16.8,
    marginLeft: 9,
    color: colors.palette.white
  } as TextStyle,

  TooltipContainer: {
    marginHorizontal: 9
  } as ViewStyle,

  CourseRatioText: {
    flexGrow: 1,
    flexDirection: 'row',
    marginTop: 15.67
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
})
