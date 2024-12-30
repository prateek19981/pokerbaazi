import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  ListContentContainer: {
    paddingHorizontal: 16
  },

  ItemContainer: {
    marginVertical: 8
  },

  Container: {
    backgroundColor: colors.palette.white,
    paddingTop: 6,
    flex: 1
  },

  EmptyView: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 40
  },

  EmptyViewIcon: {
    height: 100,
    width: 150
  },

  EmptyViewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  EmptyViewInfo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    justifyContent: 'center'
  },

  EmptyViewDetail: {
    fontSize: 14,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'center'
  },
  SmallCardView: {
    marginTop: 16,
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    height: 72,
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  Wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  CenteredRowWithFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
  OtherSectionsIconContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.grey9FD,
    padding: 12
  },
  ButtonTextContainer: {
    marginLeft: 12,
    flexDirection: 'column',
    flex: 1
  } as ViewStyle,
  OtherGreyStaticText: {
    color: colors.palette.blue67,
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,
  ArrowContainer: {
    width: 18,
    height: 24,
    justifyContent: 'center',
  } as ViewStyle,
  Arrow: {
    borderColor: colors.palette.greyA2,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,
})
