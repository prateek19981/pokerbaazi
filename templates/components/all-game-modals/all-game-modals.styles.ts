import { StyleSheet, ColorPropType, Platform, ViewStyle } from 'react-native'
import { Color } from '../../../../utils/colors'
import normalize from '../../../../utils/normalize-text'
import { grid } from '../../common.styles'
import { tableDimensions } from '../../adjuster'

const color = {
  // background: 'rgba(17, 36, 46, 0.2)',
  white: Color.WHITE,
  blue: Color.BLUE_95,
  hrBlack: Color.BLACK_15,
  container: Color.WHITE_02,
}

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const styles = StyleSheet.create({
  table: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  MarkupContainer: {
    position: 'absolute',
    top: 200,
    bottom: 200,
    left: 0,
    right: 0,
    zIndex: 200,
    backgroundColor: 'black',
  },
  MarkupButton: {
    width: 120,
    marginHorizontal: 5,
    marginVertical: 5,
    color: 'white',
    backgroundColor: Color.CYAN_2C,
    height: 40,
    textAlign: 'center',
    lineHeight: 30,
    padding: 5,
  },
})
