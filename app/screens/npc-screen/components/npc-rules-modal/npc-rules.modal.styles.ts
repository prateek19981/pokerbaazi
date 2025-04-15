import { createStyleSheet } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  ModalStyle: {
    overflow: 'hidden'
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 24,
    paddingTop: 12,
    borderBottomColor: colors.palette.greyE9E,
    borderBottomWidth: 1
  } as ViewStyle,
  Dragger: {
    backgroundColor: colors.palette.white,
    height: 4,
    width: 52,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 14,
    borderRadius: 16
  } as ViewStyle,
  MainContainer: {
    backgroundColor: colors.palette.black1A,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    width: '100%',
    paddingBottom: 34
  },
  HeaderText: {
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    fontSize: 18,
    lineHeight: 24
  },
  HeaderTextContainer: {
    flex: 1
  },
  Icon: {
    width: 40,
    height: 40,
    marginRight: 16
  },

  InfoContainer: {
    paddingTop: 20,
    flex: 1
  },
  InfoHeader: {
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  },
  InfoPoints: {
    marginRight: 20,
    fontFamily: fonts.semibold,
    color: colors.palette.greyD3D,
    fontSize: 12,
    lineHeight: 15
  },
  PointsContainer: {
    paddingTop: 12,
    flexDirection: 'row'
  },
  Dot: {
    fontFamily: fonts.semibold,
    color: colors.palette.greyD3D,
    fontSize: 12,
    lineHeight: 15,
    paddingHorizontal: 6
  },
  ScrollViewContainer: {
    height: Device.screenHeight * 0.5
  },
  MedalContainer: { marginTop: 4, paddingLeft: 16 },
  Row: { flexDirection: 'row', marginTop: 8, alignItems: 'center' },
  MedalText: { fontSize: 12, lineHeight: 15, color: colors.palette.white },
  MedalPointsText: { fontSize: 12, lineHeight: 15, color: colors.palette.white, fontFamily: fonts.semibold },
  MedalIcon: { width: 20, height: 22, marginRight: 8 },
  PaddingTop: {
    paddingTop: 8
  },
  Bold: { fontFamily: fonts.bold },
  FaqContainer: { paddingTop: 20, paddingBottom: 30 },
  InstagramViewActionArrow: {
    height: 32,
    width: 32,
    borderRadius: 8,
    alignItems: 'flex-end',
    justifyContent: 'center'
  },

  InstagramViewActionArrowImg: {
    marginTop: 4,
    width: 16,
    height: 16,
    transform: [{ rotate: '360deg' }]
  },

  TermsConditionsView: {
    marginVertical: 16,
    borderRadius: 16,
    padding: 8,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  TermIconStyle: {
    height: 32,
    width: 32,
    marginRight: 12
  } as ImageStyle,

  TermTitleBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TermTitle: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle,

  TermTitleBold: {
    fontFamily: fonts.semibold,
    marginRight: 2
  } as TextStyle
}))
