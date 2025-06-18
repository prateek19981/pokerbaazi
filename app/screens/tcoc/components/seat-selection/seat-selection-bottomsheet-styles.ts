import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.black00,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: Device.insetBottom + (Device.isAndroid ? 36 : 10)
  },
  HeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  TopHeading: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  },
  CrossIconCont: {
    color: colors.palette.white,
    backgroundColor: colors.palette.black,
    borderRadius: 11,
    height: 22,
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 3,
    right: 3
  },
  CrossIcon: {
    color: colors.palette.white
  },
  TabsContainer: {
    flexDirection: 'row',
    marginTop: 16
  },
  TabCont: {
    borderWidth: 1,
    borderColor: colors.palette.gre7A7,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    alignItems: 'center',
    flexGrow: 1
  },
  TabText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.regular
  },
  TabContSelected: {
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.blueF6F
  },
  TabTextSelected: {
    color: colors.palette.white
  },
  BannerContainer: {
    marginTop: 24
  },
  BannerImage: {
    width: 'auto'
  }
})
