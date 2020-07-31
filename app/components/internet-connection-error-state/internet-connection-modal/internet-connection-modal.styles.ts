import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { palette } from '../../../theme/palette'

export const internetConnectionModalStyles = {
  Wrapper: {
    flexDirection: 'row',
    backgroundColor: palette.grey_E5,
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
    fontWeight: '600',
    color: palette.grey_61,
    lineHeight: 30,
  } as TextStyle,

  SlowConnectionSubTitle: {
    fontSize: 12,
    color: palette.grey_97,
  } as TextStyle,

  CloseIconContainer: {
    width: 25,
  } as ViewStyle,

  CloseButton: {
    marginTop: 11,
    marginBottom: 11,
  },

  SlowConnectionTitleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
}
