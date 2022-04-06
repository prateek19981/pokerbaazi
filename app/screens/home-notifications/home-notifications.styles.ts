import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    justifyContent: 'center',
    paddingTop: 10,
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  MainContainer: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  NotificationContainer: {
    marginVertical: 8,
    marginHorizontal: 20
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    borderBottomEndRadius: 8,
    borderBottomStartRadius: 8,
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB
  } as ViewStyle,

  NotificationHeader: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 4,
    marginHorizontal: 2,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NotificationHeaderText: {
    color: colors.inverseBlackWhiteColor,
    textAlign: 'left',
    fontSize: 13,
    lineHeight: 17,
  } as TextStyle,

  NotificationIcon: {
    marginRight: 4,
  } as ViewStyle,

  NotificationHeaderLeft: {
    flex: 0.7,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignSelf: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NotificationHeaderRight: {
    flex: 0.3,
    justifyContent: 'flex-end',
  } as ViewStyle,

  DateText: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'right',
    marginRight: 6,
  } as TextStyle,

  TimeHeaderText: {
    color: colors.palette.greyFC,
    fontSize: 10,
    lineHeight: 15,
    paddingLeft: 2,
  } as TextStyle,

  NotificationDetailText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'left',
  } as TextStyle,

  NotificationBody: {
    paddingHorizontal: 16,
    borderRadius: 8,
    paddingVertical: 8,
  } as ViewStyle,

  NotificationBodyContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  } as ViewStyle,

  NoNotificationContainer: {
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    marginBottom: 4
  },
  ListContainer: {
    flexGrow: 1,
    paddingBottom: 15
  }

})
