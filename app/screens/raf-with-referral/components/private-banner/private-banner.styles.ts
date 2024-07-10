import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({

  BannerContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 16,
    paddingLeft: 16,
    marginHorizontal: 16,
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
  },
  TextContainer: {
    marginVertical: 16,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  MainText: {
    marginBottom: 4,
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
  },
  SubText: {
    marginBottom: 20,
    color: colors.palette.greyD3D,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 13,
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  IconContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 10,
    height: 16,
    width: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ButtonText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12,
    marginLeft: 4,
    lineHeight: 24,
  },
  Image: {
    width: Device.windowWidth * 0.57,
    height: Device.windowWidth * 0.23,
    position: 'absolute',
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
})
