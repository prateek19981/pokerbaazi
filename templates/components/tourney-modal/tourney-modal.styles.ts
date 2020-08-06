import { Dimensions, StyleSheet } from 'react-native'
import { Color } from '../../../app/utils/colors'
import { fonts } from '../../../app/theme'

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
    backgroundColor: 'transparent',
  },
  BlindUpTitleText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 12,
    color: '#FFFFFF',
  },
  InfoIcon: {
    marginRight: 9,
  },
  DescriptionText: {
    fontSize: 20,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: '#FFFFFF',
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
