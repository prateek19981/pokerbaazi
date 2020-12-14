import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
  } as ViewStyle,

  List: {
    flexGrow: 1
  } as ViewStyle,

  LoaderContainer: {
    position: 'absolute',
    zIndex: 9,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonContainer: {
    marginLeft: 16,
    marginVertical: 7,
    // marginBottom: 8
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 7,
    marginHorizontal: 15,
    marginTop: 17
  } as ViewStyle,

  CardContent: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 0,
  },

  TicketStatusContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 120,
    height: 24,
    alignItems: 'center'
  } as ViewStyle,

  TicketStatusText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  TicketName: {
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  TicketDescContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TicketDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    paddingVertical: 7,
    flex: 0.8
  } as TextStyle,

  TicketWorthContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TicketIcon: {
    width: 16,
    height: 16,
    marginHorizontal: 5
  } as ImageStyle,

  TicketWorth: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray52
  } as TextStyle,

  TicketValue: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.black262D
  } as TextStyle,

  ArrowWrapper: {
    flex: 0.2,
    alignItems: 'flex-end',
    paddingRight: 20
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.black,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  }
})
