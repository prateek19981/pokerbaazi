import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  HeaderTitle: {
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  Container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AuctionItemBg: {
    borderRadius: 20
  } as ImageStyle,

  AuctionItemBgView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 150,
    borderRadius: 20,
    overflow: 'hidden'
  } as ImageStyle,

  TeamImage: {
    height: 110,
    width: 110,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  LockImageWrap: {
    alignItems: 'center',
    gap: 2
  } as ViewStyle,

  LockImageBg: {
    height: 48,
    width: 48,
    backgroundColor: colors.palette.white,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8
  } as ImageStyle,

  LockImage: {
    height: 24,
    width: 24
  } as ImageStyle,

  AuctionTeamWrap: {
    gap: 24,
    paddingVertical: 24
  } as ViewStyle,

  TeamSectionWrap: {
    gap: 12
  } as ViewStyle,

  AuctionTeamTitle: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.palette.black
  } as TextStyle,

  TeamMemberRow: {
    display: 'flex',
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between'
  } as ViewStyle,

  TeamMemberTextWrap: {
    gap: 2,
    justifyContent: 'center'
  } as ViewStyle,

  TeamMemberItem: {
    flexDirection: 'row',
    flexBasis: '48%',
    padding: 8,
    gap: 8,
    justifyContent: 'flex-start',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.palette.greyDA
  } as ViewStyle,

  TeamMemberAvatar: {
    width: 36,
    height: 36,
    borderRadius: 8,
    overflow: 'hidden'
  } as ImageStyle,

  TeamMemberName: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black
  } as TextStyle,

  TeamMemberDesg: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey7C
  } as TextStyle,
})
