import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.greyF2,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingVertical: 15
  } as ViewStyle,

  ModalKYCContainer: {
    height: 300
  },

  ModalCard: {
    height: 135,
    marginTop: 15,
    marginHorizontal: 16,
  },

  ModalImage: {
    height: "100%",
    width: "100%"
  },

  ModalNudgeButton: {
    position: "absolute",
    top: 80,
    left: "46.5%",
    backgroundColor: colors.palette.green22,
    height: 32,
    width: 120,
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 24,
  },

  ModalInviteButton: {
    position: "absolute",
    top: 70,
    left: "46.5%",
    backgroundColor: colors.palette.blue7B3,
    height: 32,
    width: 120,
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 24
  },

  KYCInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  ModalKYCButton: {
    backgroundColor: colors.palette.green22,
    height: 40,
    width: 280,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 24
  },

  ModalKYCImage: {
    width: 160,
    height: 160
  },

  ModalCardHeading: {
    color: colors.palette.black00,
    fontSize: 18,
    fontFamily: fonts.medium
  },

  ModalCardSubText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey777,
    width: Device.screenWidth - 230,
  },

  Button: {
    alignItems: 'center',
    height: 40,
    width: 168,
    justifyContent: 'center',
    borderRadius: 4,
    alignSelf: 'center',
    marginVertical: 16
  },

  ButtonText: {
    fontSize: 14,
    color: colors.palette.white,
  },
})
