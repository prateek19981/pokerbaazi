import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24
  } as ViewStyle,

  RankBGImageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.palette.white008,
    marginHorizontal: 16,
    marginBottom: 16
  } as ViewStyle,

  HeaderMT: {
    marginTop: 16
  } as ViewStyle,

  RankBGImage: {
    width: Device.screenWidth - 32,
    aspectRatio: .823
  } as ImageStyle,

  UserDetailsContainer: {
    marginTop: 130 * HEIGHT_SCALE,
    paddingHorizontal: 8
  } as ViewStyle,
  UsersContainerHead: {
    paddingLeft: 17,
    paddingRight: 13,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  UsersContainerHeadLeft: {
    flexDirection: 'row'
  } as ViewStyle,
  UsersContainerHeadText: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    fontWeight: '400',
    fontFamily: fonts.regular
  } as TextStyle,
  UsersContainerHeadNameText: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    fontWeight: '400',
    fontFamily: fonts.regular,
    marginLeft: 13
  } as TextStyle,
  UserDetails: {
    width: Device.screenWidth - 48,
    aspectRatio: 4.33,
    marginTop: 12,
    paddingTop: 22,
    paddingBottom: 15
  } as ImageStyle,
  LowRanlUserDetails: {
    width: Device.screenWidth - 48,
    aspectRatio: 4.59,
    marginTop: 16,
    paddingTop: 15,
    paddingBottom: 15,
    backgroundColor: colors.palette.black,
    borderWidth: 1,
    borderColor: colors.palette.greyD3D,
    borderRadius: 8
  } as ViewStyle,
  UsersNameScoreContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingRight: 15
  } as ViewStyle,
  UserDetailsParent: {
    flexDirection: 'row',
    overflow: 'hidden',
    flex: 1
  } as ViewStyle,
  UserDetailsParentRight: {
    flex: 1
  },
  UsersRankMedalContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingRight: 15,
    flex: 1,
    alignItems: 'flex-end'
  } as ViewStyle,
  UsersRankLocationContainer: {
    flexDirection: 'row'
  } as ViewStyle,
  UsersNameText: {
    color: colors.palette.white,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: fonts.bold
  } as TextStyle,
  UsersNameScore: {
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '500',
    fontFamily: fonts.medium
  } as TextStyle,
  UsersRank: {
    color: colors.palette.golden8f,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
    includeFontPadding: false,
    width: '18%',
    textAlign: 'center',
    alignSelf: 'flex-end'
  } as TextStyle,
  LowRankUserRank: {
    color: colors.palette.greyD3D,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
    includeFontPadding: false,
    width: '18%',
    textAlign: 'center',
    alignSelf: 'center'
  } as ViewStyle,
  UsersLocation: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    fontWeight: '400',
    fontFamily: fonts.regular,
    alignSelf: 'flex-end',
    marginBottom: 2
  } as TextStyle,
  UsersLocationParent: {
    borderBottomWidth: 1,
    paddingBottom: 1,
    borderColor: colors.palette.greyD3D
  },
  MedalsContainer: {
    flexDirection: 'row',
    alignItems: 'center'

  } as ViewStyle,
  Medal: {
    width: 16,
    height: 18,
    marginLeft: 4
  } as ImageStyle,
  MedalCount: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    fontWeight: '500',
    fontFamily: fonts.bold,
    marginLeft: 2
  } as TextStyle

})
