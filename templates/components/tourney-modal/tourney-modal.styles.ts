import { Dimensions, StyleSheet } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export const styles = StyleSheet.create({
  ModalStyle: {
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BlindUpTitleView: {
    flexDirection: 'row',
    marginTop: 5,
    alignSelf: 'center',
    backgroundColor: colors.palette.transparent,
  },
  BlindUpTitleText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 12,
    color: colors.palette.white,
  },
  InfoIcon: {
    marginRight: 9,
  },
  DescriptionText: {
    fontSize: 20,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: colors.palette.white,
    textAlign: 'center',
  },
  AdditionalTextStyling: {
    marginTop: 14,
  },

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  SvgContainer: {
    marginTop: -150,
  },
})
