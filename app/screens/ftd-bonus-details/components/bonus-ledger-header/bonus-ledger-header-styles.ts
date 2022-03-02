import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  TitleContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 5,
  },
  HeaderImage: {
    height: 32,
    width: 32,
    marginRight: 12,
  },
  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.black,
  },
  Divider: {
    backgroundColor: colors.palette.grey70,
    height: 1,
    opacity: 0.14,
  },
  LedgerHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  HeaderGameTypeContainer: {
    flex: 0.35,
    alignItems: 'flex-start',
  },
  GameTypeContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  LedgerHeaderImage: {
    height: 16,
    width: 20,
  },
  LedgerHeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
    marginTop: 4,
  },

  GeneralLedgerHeader: {
    alignItems: 'center',
    flex: 0.25,
  },

  HeaderImageContainer: {
    padding: 10,
  } as ViewStyle,

  HeaderTitleImage: {
    height: 18,
    width: 18,
  },
  PopoverContent: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  },
  DropDownContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    zIndex: 3,
  } as ViewStyle,
})
