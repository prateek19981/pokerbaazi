import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginHorizontal: 15,
    marginTop: 7,
    marginBottom: 10,
  } as ViewStyle,

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 8,
  } as ViewStyle,

  LeftText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  SupportMailText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  } as TextStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 2,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  LeftTextType: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,
  LeftTextRow: {
    flexDirection: 'row',
  },

  LeftTextStatusContainer: {
    backgroundColor: colors.palette.green22,
    marginTop: 8,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,

  StatusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  CashBalanceValue: {
    // flex: 0.5,
    alignItems: 'flex-end',
    position:'absolute',
    top: 30,
    right: 15
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

  InfoIcon: {
    marginTop: 8,
    width: 14,
    height: 14,
  } as ViewStyle,

  ViewStatusButton: {
    flexDirection: 'row',
    marginTop: 10,
  } as ViewStyle,

  ViewStatusText: {
    color: colors.palette.blue04,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
  } as TextStyle,

  DetailsPopUpContent: {
    paddingHorizontal: 15,
    paddingBottom: 2,
    width: '100%',
    // flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  DetailsView: { flexDirection: 'row', width: '80%', justifyContent: 'space-between', paddingVertical: 20 },
  ArrowView: { marginTop: 5 },
  TopOuterCircle: {
    height: 12,
    width: 12,
    borderColor: colors.palette.blue04,
    borderWidth: 2,
    borderRadius: 6,
    justifyContent: 'center',
  },
  TopInnerCircle: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.blue04,
    alignSelf: 'center',
  },
  DashLine: {
    width: 1,
    height: 54.5,
    borderStyle: 'dashed',
    borderWidth: 1,
    // borderRadius: 1,
    borderColor: colors.palette.greyFC,
    marginLeft: 5,
  },
  BottomOuterCircle: {
    height: 12,
    width: 12,
    borderColor: colors.palette.greyFC,
    borderWidth: 2,
    borderRadius: 6,
    justifyContent: 'center',
  },
  BottomInnerCircle: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.greyFC,
    alignSelf: 'center',
  },
  DetailsTextContainer: { width: '95%', paddingTop: 2, paddingLeft: 5 },
  DetailsText1: { width: '100%', fontSize: 14, color: colors.palette.blue04, lineHeight: 20, fontFamily: fonts.regular },
  DetailsText2: { fontSize: 12, color: colors.palette.greyFC },
  DetailsText3View: { position: 'absolute', bottom: 0, marginBottom: -20 },
  DetailsText3: { fontSize: 14, color: colors.palette.black },
  DetailsText4: { fontSize: 12, color: colors.palette.greyFC },

})
