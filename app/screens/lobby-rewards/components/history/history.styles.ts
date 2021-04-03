import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  BaseContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
  Container: {
    justifyContent: 'center',
    paddingTop: 10,
    flex: 1,
  } as ViewStyle,

  MainContainer: {
    flex: 1,
  } as ViewStyle,

  HistoryContainer: {
    marginVertical: 8,
    marginHorizontal: 20,
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    borderBottomEndRadius: 8,
    borderBottomStartRadius: 8,
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
  } as ViewStyle,

  HistoryHeader: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 8,
    marginHorizontal: 8,
    justifyContent: 'space-between',
  } as ViewStyle,

  ReferenceText: {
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

  HistoryDetailText: {
    color: colors.palette.grey9B,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'left',
  } as TextStyle,

  HistoryBody: {
    flexDirection: 'column',
    marginHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 8,
  } as ViewStyle,

  HistoryBodyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  DescriptionText: {
    color: colors.palette.black00,
    textAlign: 'left',
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  NoHistoryContainer: {
    alignItems: 'center',
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center',
  } as ViewStyle,

  Header: {
    marginBottom: 4,
  },

  Row: {
    flexDirection: 'row',
  } as ViewStyle,

  ButtonContainer: {
    marginLeft: 10,
    marginTop: 7,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue04,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue04,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 0,
  },

})
