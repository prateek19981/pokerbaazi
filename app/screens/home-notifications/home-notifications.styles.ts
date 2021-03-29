import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    paddingTop: 10,
    flex: 1
  } as ViewStyle,

  MainContainer: {
    flex: 1,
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
    color: colors.palette.black00,
    textAlign: 'left',
    fontSize: 13,
    lineHeight: 17,
  } as TextStyle,

  NotificationIcon: {
    marginRight: 4,
  } as ViewStyle,

  NotificationHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignSelf: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NotificationHeaderRight: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  } as ViewStyle,

  DateText: {
    color: colors.palette.greyFC,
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
    color: colors.palette.greyFC,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'left',
  } as TextStyle,

  NotificationBody: {
    flexDirection: 'column',
    marginHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 8,
  } as ViewStyle,

  NotificationBodyContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  } as ViewStyle,

  NoNotificationContainer: {
    alignItems: 'center',
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    marginBottom: 4
  }

})
