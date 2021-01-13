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
    paddingHorizontal: 8,
    marginHorizontal: 8,
    justifyContent: 'space-between',
  } as ViewStyle,

  NotificationHeaderText: {
    color: colors.palette.greyFC,
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 17,
  } as TextStyle,

  DateTimeHeader: {
    flexDirection: 'row',
  } as ViewStyle,

  DateText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'right',
    marginRight: 6,
  } as TextStyle,

  TimeHeaderText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    paddingLeft: 2,
  } as TextStyle,

  NotificationDetailText: {
    color: colors.palette.grey9B,
    fontSize: 10,
    lineHeight: 15,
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
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    marginBottom: 4
  }

})
