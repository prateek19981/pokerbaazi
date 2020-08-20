import {
  StyleSheet,
} from 'react-native'

// export const palette = {
//   black: '#1d1d1d',
//   white: '#ffffff',
//   offWhite: '#e6e6e6',
//   orange: '#FBA928',
//   orangeDarker: '#EB9918',
//   lightGrey: '#939AA4',
//   lighterGrey: '#CDD4DA',
//   angry: '#dd3333',
//   red: '#D60E00',
//
//   cardRed: '#C10410',
//   codGray: '#1A1A1A',
//   dolly: '#FFFB8D',
//   nileBlue: '#183848',
//   tropicalRainForest: '#027D4E',
//   meteor: '#C27215',
//   rust: '#AE340F',
//   roseWhite: '#FFFAFA',
//   doveGray: '#707070',
//   blueRibbon: '#0670EB'
// }
//
//
// export const color = {
//   /**
//    * The palette is available to use, but prefer using the name.
//    */
//   palette,
//   /**
//    * A helper for making something see-thru. Use sparingly as many layers of transparency
//    * can cause older Android devices to slow down due to the excessive compositing required
//    * by their under-powered GPUs.
//    */
//   transparent: 'rgba(0, 0, 0, 0)',
//   /**
//    * The screen background.
//    */
//   background: palette.white,
//   /**
//    * The main tinting color.
//    */
//   primary: palette.orange,
//   /**
//    * The main tinting color, but darker.
//    */
//   primaryDarker: palette.orangeDarker,
//   /**
//    * A subtle color used for borders and lines.
//    */
//   line: palette.offWhite,
//   /**
//    * The default color of text in many components.
//    */
//   text: palette.white,
//   /**
//    * Secondary information.
//    */
//   dim: palette.lightGrey,
//   /**
//    * Error messages and icons.
//    */
//   error: palette.angry,
//
//   /**
//    * Storybook background for Text stories, or any stories where
//    * the text color is color.text, which is white by default, and does not show
//    * in Stories against the default white background
//    */
//   storybookDarkBg: palette.black,
//
//   /**
//    * Storybook text color for stories that display Text components against the
//    * white background
//    */
//   storybookTextColor: palette.black,
//   /**
//    * Badge color
//    */
//   badgeColor: palette.red,
//
//   /**
//    * Top button background color on Games Table
//    */
//   topButtonBackground: palette.codGray,
//   /**
//    * Avatar background on Games Table
//    */
//   avatarBackground: palette.codGray,
//   /**
//    * User's Badge Money Text Color on Games Table
//    */
//   badgeMoneyColor: palette.dolly,
//   /**
//    * User's Badge Money Background Color on Games Table
//    */
//   badgeMoneyBackground: palette.black,
//   /**
//    * User's Badge Money Border Color on Games Table
//    */
//   badgeMoneyBorderColor: palette.doveGray,
//   /**
//    * Top button border color on Games Table
//    */
//   topButtonBorderColor: palette.nileBlue,
//   /**
//    * Call button background color on Games Table
//    */
//   callButtonBackground: palette.tropicalRainForest,
//   /**
//    * Raise button background color on Games Table
//    */
//   raiseButtonBackground: palette.meteor,
//   /**
//    * Raise button background color on Games Table
//    */
//   foldButtonBackground: palette.rust,
//   /**
//    * Black background on Games Table
//    */
//   mainBlackBackground: palette.codGray,
//   /**
//    * Text color of top button on Games Table
//    */
//   topButtonTextColor: palette.roseWhite,
//   /**
//    * Radiant border color of top button on Games Table
//    */
//   radiantTopButtonBorderColor: palette.blueRibbon,
// }

export const Color = {
  WHITE: '#ffffff',
  BLUE_4A: '#4AA4F8',
  GREY_36: '#363636',
  RED_FF: '#FF2800',
  GREY_BF: '#BFBFBF',
  GREY_B3: '#B3B3B3',
  BLUE_04: '#041B67',
  GREY_90: '#909090',
  BLUE_95: 'rgba(17, 36, 46, 0.95)', // TODO: Use #RRGGBBAA for all following
  WHITE_O_1: 'rgba(255, 255, 255, 0.1)',
  WHITE_02: 'rgba(255, 255, 255, 0.02)', // TODO: Standardize naming
  BLACK_15: 'rgba(0, 0, 0, 0.15)',
  BLACK_O_15: 'rgba(0, 0, 0, 0.15)', // TODO: Dedupe
  BLACK_O_25: 'rgba(0, 0, 0, 0.25)',
  GOLD_EF: '#EF9F42',
  GREY_CF: '#CFCFCF',
  BLUE_18: '#183848',
  GREY_E5: '#E5E5E5',
  GREY_61: '#616161',
  GREY_97: '#979797',
  GREY_F2: '#F2F2F2',
  GREY_9E: '#9E9E9E',
  BLUE_2F: '#2F96F7',
  BLUE_01: '#0175E3',
  BLACK_24: '#242424',
  GREY_70: '#707070',
  GREY_9D: '#9D9D9D',
  GREY_FA: '#FAFAFA',
  BLACK_27: '#272933',
  RED_C5: '#C51D23',
  GREEN_0E: '#0E4335',
  GREY_9A: '#9A9A9A',
  GREY_A7: '#A7A7A7',
  BLACK_41: '#414141',
  GREY_E1: '#E1E1E1',
  GREY_4E: '#4E4D4D',
  RED_D6: '#D60E00',
  BLACK: '#000000',
  GREY_4F: '#4F5266',
  GREY_52: '#525252',
  PURPLE_7E: '#7E07AA',
  GREY_50: '#505050',
  GREY_E6: '#E6E6E6',
  GREY_81: '#818181',
  GREEN_0F: '#0F5845',
  YELLOW_E3: '#E38F06',
  BLACK_2ED: '#2E2D2D',
  BLACK_2E: '#2E2E2E',
  BLUE_F5: '#F5FCFF',
  BLACK_0E: '#0E151D',
  GREY_C5: '#c5c5c5',
  GREY_EB: '#ebebeb',
  GREY_ED: '#EDEDED',
  GREY_FAB: '#FAFBFC',
  BLACK_1D: '#1D1D1D',
  PINK_E9: '#e91e63',
  GREY_DB: '#DBDBDB',
  GREY_6F: '#6F6E6E',
  RED_FA: '#FA0C0C',
  GREY_F5: '#F5F5F5',
  YELLOW_FF: '#FFDC64',
  BLACK_1A: '#1A1A1A',
  RED_AE: '#ae2617',
  BLUE_1B: '#1b6bc8',
  GREEN_37: '#37a268',
  GOLD: '#da9e20',
  GREEN_02: '#027D4E',
  BLUE_06: '#0670EB',
  GREY_86: '#868686',
  GREY_A2: '#A2A5AA',
  GREY_6FC: '#6F6C6C',
  GREEN_22: '#22C347',
  GREEN_29: '#132229',
  RED_D5: '#D53649',
  GREY_B1: '#B1B2B3',
  GREY_F0: '#F0F0F0',
  GREY_E2: '#E2E2E2',
  GREY_71: '#717171',
  GREY_57: '#575757',
  GREY_47: '#474747',
  GREY_9B: '#9B9B9B',
  GREY_8B: '#8B8B8B',
  RED_C2: '#C26C61',
  GREY_EC: '#ECECEC',
  BLACK_3C: '#3C3A3B',
  BLACK_30: '#303030',
  GREY_FE: '#FEFEFE',
  CYAN_4E: '#4ECBFE',
  CYAN_11: '#11B9FE',
  GREY_8D: '#8D8D8D',
  GREEN_27: '#27DC9B',
  GREEN_00: '#00C973',
  BLUE_26: '#262850',
  GREY_C0: '#C0C0C0',
  CYAN_33: '#33CAFF',
  BROWN_E2: '#E2C181',
  CYAN_64: '#64CDFD',
  BLUE_BE: '#BEDBF9',
  BLUE_52: '#5261ED',
  RED_D7: '#D74456',
  GREY_7C: '#7C7C7C',
  GREY_AD: '#ADADAD',
  PURPLE_F0: '#F0EFF4',
  GREY_62: '#626366',
  CYAN_38: '#38ABFF',
  GREY_48: '#48484A',
  CYAN_07: '#0C7BE3',
  GREY_5D: '#5D5D5D',
  GREY_B1B1: '#B1B1B1',
  CYAN_2C: '#2C98FF',
  RED_EB: '#EB5C6C',
  BROWN_D4: '#D4604F',
  CYAN_37: '#3797F1',
  GREEN_00C: '#00C6B1',
  BLACK_1C: '#1C1C1C',
  BLACK_07: '#070707',
  GOLD_FB: '#FB7A19',
  GREY_ADA: '#ADACAC',
  GREY_F8: '#F8F8F8',
  GREY_C1: '#C1C1C1',
}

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
