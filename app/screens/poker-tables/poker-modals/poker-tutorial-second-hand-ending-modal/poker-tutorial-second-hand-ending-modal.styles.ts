import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view-tutorial/poker-table-view-tutorial.config'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    backgroundColor: colors.palette.black55,
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'center',
  },

  Container: {
    width: Device.screenWidth - 50,
    padding: 18,
    alignItems: 'center',
    borderRadius: 12,
  },

  Confetti: {
    position: 'absolute',
    top: -20,
    width: Device.screenWidth,
    height: Device.screenWidth / 1.5,
    zIndex: 10
  },

  CloseButtonContainer: {
    padding: 3,
    paddingRight: 0,
    alignSelf: 'flex-end',
    zIndex: 11
  },

  CloseButton: {
    height: 15,
    width: 15,
    alignSelf: 'flex-end',
  } as ImageStyle,

  Title: {
    color: colors.palette.orangeE2F,
    fontSize: 24,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginHorizontal: 10,
    marginBottom: 8,
  },

  SubTitle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    flexWrap: 'wrap',
    textAlign: 'center',
  },

  Image: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
    borderRadius: 5,
    width: '100%'
  },

  ButtonContainer: {
    borderRadius: 8,
    width: '100%',
    alignSelf: 'center',
    marginBottom: 10,
  },

  ButtonStyle: {
    width: '100%',
  },

  Kudos: {
    width: '70%',
    height: 60 * Device.tableScale,
    marginTop: -30,
    marginBottom: 2
  },

  PracticePokerImage: {
    width: '100%',
    height: Device.screenWidth / 1.5,
  },

  AnotherRound: {
    color: colors.palette.grayF9,
    fontSize: 15,
    fontFamily: fonts.medium,
  },

  CustomButton: {
    width: '100%',
    marginVertical: 10,
  },

  GreenButton: {
    backgroundColor: colors.palette.green536,
    marginTop: 10,
    marginBottom: 20,
  },

  LoadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  LoadingText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    marginRight: 5,
  },
})
