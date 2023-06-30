import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    margin: 16,
    height: 146,
    backgroundColor: colors.palette.grey222,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.palette.grey31
  },
  Header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    flexDirection: 'row'
  },
  Heading: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.palette.greyD3D,
    lineHeight: 22,
    letterSpacing: 0.6
  },
  BottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
  },
  IconContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Icon: {
    height: 48,
    width: 48,
    backgroundColor: colors.palette.blue0EB,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  Text: {
    fontFamily: fonts.regular,
    fontSize: 14,
    marginVertical: 12,
    color: colors.palette.greyD3D
  },
  ArrowIcon: {
    transform: [{ rotate: '90deg' }],
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  TargetIcon: {
    height: 32,
    width: 32
  },
  Strike: {
    height: 1.8,
    width: 28,
    marginHorizontal: 15,
  }
})
