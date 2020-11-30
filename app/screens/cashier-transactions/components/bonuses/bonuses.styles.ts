import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardsContainer: {
    marginTop: 20,
    paddingHorizontal: 10
  },

  Container: {
    flex: 1,
    marginBottom: 15,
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

  Content: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between'
  },
  Row: {
    flexDirection: 'row',
  },
  ButtonContainer: {
    marginLeft: 10,
    marginTop: 17,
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

  CardContainer: {
    paddingVertical: 12,
    marginTop: 15,
    marginHorizontal: 15,
  },

  leftText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC
  },

  rightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3
  },

  textContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 12
  },

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 3,
    width: '100%',
    justifyContent: 'flex-start'
    // flexDirection: 'row',
    // justifyContent: 'space-between',
  },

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

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 0,
  },

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,

})
