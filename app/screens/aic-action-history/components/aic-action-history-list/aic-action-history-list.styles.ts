import { createStyleSheet, fonts } from '@theme'
import { StyleSheet, ViewStyle, ImageStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ListingContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1
  } as ViewStyle,

  ListingContentContainer: {
    paddingVertical: 8
  },

  Shimmer: {
    width: '100%',
    height: 107,
    marginVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5
  },

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5
  } as ViewStyle,

  PageLoaderContainer: {
    width: '100%',
    height: '100%',
    zIndex: 13,
    elevation: 5
  } as ViewStyle,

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
    height: 200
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

  ClearFiltersButton: {
    marginTop: 24,
    borderColor: colors.palette.green0F,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    width: 240,
    alignItems: 'center'
  },

  ClearFiltersText: {
    fontSize: 16,
    color: colors.palette.green0F,
    fontFamily: fonts.medium,
    lineHeight: 24
  },

  DepositCtaButton: {
    marginTop: 24,
    backgroundColor: colors.palette.green0F,
    borderRadius: 8,
    paddingVertical: 12,
    width: 240,
    alignItems: 'center'
  },

  DepositCtaText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 24
  },

  ListFooterHeight: {
    height: 70,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TDSToggleContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.palette.blueFA,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: colors.palette.greyE9E,
    borderBottomWidth: 0.5
  },

  TDSOnlyText: {
    color: colors.palette.blue67,
    marginLeft: 8,
    flex: 1
  },

  TaxIconContainer: {
    padding: 6,
    backgroundColor: colors.palette.blueEC
  },

  TDSSwitch: {
    width: 50,
    height: 26
  },

  TDSSwitchThumb: {
    height: 22,
    width: 22,
    borderRadius: 22 / 2
  },

  TransactionDateContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginVertical: 8
  },

  TransactionDateAtIndexZero: {
    marginTop: -8
  },

  TransactionDateText: {
    color: colors.palette.black212
  },
  OuterEmptyViewContainer1: {
    marginVertical: 260,
    marginHorizontal: 55,
    alignItems: 'center'
  } as ViewStyle,

  ImageIconActivityTracker: {
    height: 48,
    width: 48
  } as ImageStyle,

  NoActivityHeading1: {
    marginTop: 16,
    color: colors.palette.brownAE,
    fontSize: 18,
    fontFamily: fonts.medium,
    textAlign: 'center'
  },

  NoActivitySubHeading1: {
    marginTop: 12,
    color: colors.palette.gre7A7,
    fontSize: 16,
    textAlign: 'center'
  }
}))
