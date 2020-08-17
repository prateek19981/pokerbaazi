import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ListHeader: {
    height: 30,
    backgroundColor: colors.palette.black46,
    flexDirection: 'row'
  },
  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white
  },
  LevelHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BlindsHeader: {
    flex: 0.35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  AnteHeader: {
    flex: 0.20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  MinsHeader: {
    flex: 0.20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ListContainer: {
    height: '100%',
    backgroundColor: colors.palette.black2F
  },
  ListText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white
  },
  SubContainer: {
    flexDirection: 'row',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45
  },
  PB35: {
    paddingBottom: 35
  },
  TACenter: {
    textAlign: "center"
  }

})
