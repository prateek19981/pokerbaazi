import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginHorizontal: 25,
    marginVertical: 30,
    borderRadius: 8,
    backgroundColor: colors.palette.blueF2,
  } as ViewStyle,

  SubContainer: {
    borderRadius: 20
  } as ViewStyle,

  ViewBadgeContainer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  BadgeName: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: '500'
  } as TextStyle,

  ImageNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between'
  } as ViewStyle,

  ViewBadge: {
    textAlign: 'right',
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: '500',
    color: colors.palette.blue06,
  } as TextStyle,

  BadgeProgressMessage: {
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.7,
    color: colors.palette.grey41,
  } as TextStyle,

  AllMostTheir: {
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: '500'
  } as TextStyle,

  ProgressContainer: {
    flexDirection: 'row',
    padding: 14,
  } as ViewStyle,

  ProgressDataContainer: {
    marginLeft: 14,
    flex: 1
  } as ViewStyle,

  ProgressBar: {
    height: 4,
    borderRadius: 20,
    width: '100%',
    backgroundColor: colors.palette.grayE4,
    marginBottom: 4,
    marginTop: 12,
  } as ViewStyle,

  Progress: {
    backgroundColor: colors.palette.blue06
  } as ViewStyle,

  ProgressRatioText: {
    fontSize: 10,
    lineHeight: 16,
    opacity: 0.5,
    color: colors.palette.grey41,
  } as TextStyle,

  Divider: {
    height: 1,
    opacity: 0.6,
    backgroundColor: colors.palette.grey4E4
  } as ViewStyle,

})
