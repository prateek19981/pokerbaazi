import {
  StyleSheet,
} from 'react-native'
import { Color } from './colors'

export const color: { [key: string]: string } = {
  red: Color.RED_FA,
  background: Color.GREY_F5,
  white: Color.WHITE,
  text: Color.GREY_4E,
  black: Color.BLACK,
}

export const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
}

export const text = StyleSheet.create({
  caption: { color: Color.GREY_9A, fontFamily: font.regular, fontSize: 12 },
  headline: { color: Color.BLACK_1D, fontFamily: font.regular, fontSize: 16 },
  link: { color: Color.GREY_52, fontFamily: font.regular, fontSize: 12 },
  minion: { color: Color.GREY_9A, fontFamily: font.regular, fontSize: 10 },
  paragraph: { color: Color.BLACK_1D, fontFamily: font.regular, fontSize: 14 },
  primary: { color: color.text, fontFamily: font.regular, fontSize: 16 },
})

export const icon = StyleSheet.create({
  giant: { height: 40, width: 40 },
  large: { height: 30, width: 30 },
  medium: { height: 20, width: 20 },
  small: { height: 16, width: 16 },
  tiny: { height: 12, width: 12 },
})

export const grid = StyleSheet.create({
  bottom: { alignItems: 'flex-end' },
  center: { justifyContent: 'center' },
  end: { justifyContent: 'flex-end' },
  full: { flex: 1 },
  middle: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  spacBetween: { justifyContent: 'space-between' },
  spaceAround: { justifyContent: 'space-around' },
  spaceEvenly: { justifyContent: 'space-evenly' },
  start: { justifyContent: 'flex-start' },
  top: { alignItems: 'flex-start' },
  wrapper: { paddingLeft: 20, paddingRight: 20 },
})
