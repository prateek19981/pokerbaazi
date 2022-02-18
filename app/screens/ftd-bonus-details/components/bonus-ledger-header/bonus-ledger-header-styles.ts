import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    bottom: -1,
  },
  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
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
    lineHeight: 21.6
  },
  Divider: {
    backgroundColor: colors.palette.grey70,
    height: 1,
    width: '100%',
    marginTop: 8,
    opacity: 0.14
  },
  LedgerHeaderContainer: {
    flexDirection: 'row',
    height: 58,
    alignItems: 'center',
  },
  HeaderGameTypeContainer: {
    flex: 0.4
  },
  GameTypeContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '50%'
  },
  LedgerHeaderImage: {
    height: 16,
    width: 16,
  },
  LedgerHeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
    marginTop: 4
  },
  GeneralLedgerHeader: {
    alignItems: 'center',
    flex: 0.2
  }
})
