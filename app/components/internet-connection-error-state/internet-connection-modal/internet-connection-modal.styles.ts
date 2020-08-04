import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { Color } from '../../../utils/colors'

export const internetConnectionModalStyles = {
  Wrapper: {
    flexDirection: 'row',
    backgroundColor: Color.GREY_E5,
  } as ViewStyle,

  ModalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  SlowConnectionImage: {
    resizeMode: 'contain',
    width: 150,
  } as ImageStyle,

  SlowConnectionTitle: {
    fontSize: 16,
    fontFamily: 'FiraSans-Medium',
    color: Color.GREY_61,
    lineHeight: 30,
  } as TextStyle,

  SlowConnectionSubTitle: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_97,
  } as TextStyle,

  CloseIconContainer: {
    width: 25,
  } as ViewStyle,

  CloseButton: {
    marginVertical: 11,
  } as ImageStyle,

  SlowConnectionTitleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
}
