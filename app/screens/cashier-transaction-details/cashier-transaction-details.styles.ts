import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1
  },

  ModalContainer: {
    justifyContent: 'flex-end'
  },

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  BottomCTAContainer: {
    paddingTop: 16,
    paddingBottom: 50,
    flexDirection: 'row'
  },

  InvoiceButton: {
    paddingVertical: 12,
    flex: 1,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  RepeatButton: {
    paddingVertical: 12,
    flex: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  Gap: {
    width: 16
  },
  InvoiceText: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  RepeatText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  ErrorInfoContainer: {
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center',
    paddingHorizontal: 16
  },

  ErrorInfoMessage: {
    color: colors.palette.grey373,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginVertical: 16
  },

  Dragger: {
    backgroundColor: isDark ? colors.palette.white : colors.palette.black00,
    height: 3,
    width: 53,
    marginTop: 12,
    marginBottom: 32,
    borderRadius: 16
  },

  EmptyViewContainer: {
    marginVertical: 50,
    marginHorizontal: 55,
    alignItems: 'center'
  } as ViewStyle,

  ListLoaderContainer: {
    marginHorizontal: 16,
    marginVertical: 8
  },

  FailedLottie: {
    width: 120,
    height: 200,
  } as ViewStyle,

  FailedText: {
    marginTop: -50
  } as ViewStyle,

  NoTransactionsHeading: {
    marginTop: 16,
    color: colors.palette.blue67,
    fontSize: 18,
    fontFamily: fonts.medium,
    textAlign: 'center'
  },

  NoTransactionsSubHeading: {
    marginTop: 12,
    color: colors.palette.black212,
    fontSize: 16,
    textAlign: 'center'
  },
})
