import { createStyleSheet, fonts } from '@theme'
import { TextStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  CabinetIngressContainer: {
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.grey08,
    paddingHorizontal: 8,
    minWidth: 130
  },

  HeaderText: {
    fontSize: 10,
    fontFamily: fonts.bold,
    color: colors.palette.yellowE73,
    marginTop: 8,
    marginBottom: 6
  },

  ViewDetail: {
    fontSize: 10,
    lineHeight: 16,
    fontWeight: '300',
    color: colors.palette.white
  } as TextStyle,

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8
  },

  CabinetImage: {
    height: 30,
    width: 40,
    marginRight: 8
  },
  CabinetImageText: {
    flex: 1,
    color: 'grey',
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    marginLeft: 8
  },

  ImageContainer: {
    backgroundColor: colors.palette.black040,
    borderRadius: 4,
    paddingHorizontal: 8,
    height: 36,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },

  VictoryText: {
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12
  },

  BottomContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    height: 12,
    marginVertical: 7
  },

  TrophyTextImage: {
    height: '100%',
    width: '100%',
    marginLeft: 0.5
  },

  CabinetTextImageContainer: {
    height: 8,
    width: 89
  }
}))
