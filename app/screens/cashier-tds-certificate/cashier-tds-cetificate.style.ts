import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const ITEM_MARGIN = (Device.screenWidth - (136 * 2)) / 3

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LeaderboardInfoSection: {
    paddingVertical: 16,
    alignContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey
  } as ViewStyle,

  LeaderboardInfoText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey70,
    fontFamily: fonts.medium
  } as TextStyle,

  LeaderboardUpdateText: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.black5F
  } as TextStyle,

  SelectLeaderboard: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    marginTop: 13
  } as TextStyle,

  DatePickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  DatePickerModalStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  CertificateView: {
    borderRadius: 10,
    height: 136,
    width: 136,
    marginLeft: ITEM_MARGIN,
  },

  Certificate: {
    width: 64,
    height: 64,
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden'
  },

  CertificateWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },

  CertificateNoText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  },

  CertificateDate: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyFC,
    textAlign: 'center'
  },

  CertificateInfo: {
    flexDirection: 'column',
    justifyContent: 'space-between'
  },

  DownloadButton: {
    height: 32,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: isDark ? colors.palette.whiteEA : colors.palette.blue67,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1
  },

  DownloadText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseWhiteBlackColor
  },

  ListContainer: {
    flex: 1
  } as ViewStyle,

  BottomDownloadButton: {
    width: 192,
    height: 45,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BottomButtonWrapper: {
    height: 115,
    backgroundColor: colors.inverseWhiteBlackColor,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DownloadButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,

  } as TextStyle,

  CertificateContentInfo: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 16,
    justifyContent: 'space-between'
  } as ViewStyle,

  ItemSeparator: {
    height: ITEM_MARGIN
  } as ViewStyle,

  ContentStyle: {
    flexGrow: 1,
    paddingVertical: ITEM_MARGIN
  } as ViewStyle,

  EmptyView: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  EmptyViewText: {
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle,

  ChangeSessionButton: {
    padding: 5,
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ChangeSessionText: {
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  // ----------- DropDown
  DropDownContainer: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  PdfView: {
    height: '100%',
    width: '100%'
  },

  LoaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white
  },

  Flex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  }
})
