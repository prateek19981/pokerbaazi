import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const SCREEN_WIDTH = Device.screenWidth

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.headerColor,
    paddingBottom: 24,
    paddingHorizontal: 16
  },

  InnerContainer: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: "center",
  },

  InviteInfoBlock: {
    marginLeft: 12,
  },

  InviteBannerText: { color: colors.palette.white, fontSize: 16, fontFamily: fonts.medium, marginBottom: 4 },

  HindiText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 2,
    marginLeft: 5
  },

  HindiTextBlock: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },

  Switch: { height: 16, width: 32 },

  SwitchThumb: { height: 15, width: 15, borderRadius: 15 / 2, margin: 2 },

  InviteBanner: {
    width: SCREEN_WIDTH - SCREEN_WIDTH / 1.4,
    height: SCREEN_WIDTH - SCREEN_WIDTH / 1.4,
  },

  InviteBannerBoldText: {
    color: colors.palette.white,
    fontSize: 12,
    marginTop: 4,
    fontFamily: fonts.medium,
    marginBottom: 6
  },

  ReferCodeContainer: {
    height: Device.verticalScale(32),
    paddingHorizontal: 16,
    marginTop: 8,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.greyFF3
  } as ViewStyle,

  ReferCode: {
    color: colors.palette.white,
    textAlign: 'left',
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
  } as TextStyle,

  RowCentered: { flexDirection: 'row', alignItems: 'center' },

  CodeCopyImage: { height: 32, width: 32 },

  CodeCopyText: {
    textAlign: 'right',
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  ButtonBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24
  },

  MoreOptionButton: {
    flex: 1,
    height: 40,
    backgroundColor: colors.palette.cyan0F,
  },

  WhatsAppButton: {
    flex: 1,
    backgroundColor: colors.palette.green800,
    height: 40,
    overflow: 'hidden',
    marginLeft: 8
  },

  ButtonText: {
    fontSize: 14,
    color: colors.palette.white,
    marginLeft: 4,
    fontFamily: fonts.regular,
  } as TextStyle,

  WhatsappIcon: { width: 24, height: 24 },

  ShineAnimation: {
    position: 'absolute',
    height: 60,
    width: 30,
    backgroundColor: colors.palette.greenE5,
    opacity: 0.3,
  },

  ShareIcon: {
    width: 24,
    height: 24
  }
})
