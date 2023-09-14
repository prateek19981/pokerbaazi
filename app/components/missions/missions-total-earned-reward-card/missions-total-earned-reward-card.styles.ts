import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginBottom: 8,
    height: 87,
    borderWidth: 1,
    borderColor: colors.palette.grey31,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  InnerContainer: {
    flexDirection: 'row'
  },
  ImageContainer: {
    height: 56,
    width: 56,
    marginRight: 20
  },
  Button: {
    backgroundColor: colors.palette.black46,
    borderRadius: 5,
    paddingHorizontal: 5,
    borderWidth: 0.2,
    borderColor: colors.palette.gold3DA,
    width: 100,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ButtonText: {
    color: colors.palette.gold3DA,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  TotalReward: {
    fontFamily: fonts.bold,
    fontSize: 24,
  },
  MissionsContainer: {
    marginHorizontal: 16,
    height: 64,
    borderRadius: 8
  },
  MissionsMoneyBag: {
    height: 48,
    width: 48
  },
  MissionsTotalReward: {
    fontSize: 18
  },
  MissionsButton: {
    height: 32,
    width: 110
  },
  MissionsPrizeHint: {
    paddingTop: Device.isAndroid ? 0 : 5
  },
  HomeContainer: {
    height: 100,
    margin: 16,
    borderRadius: 12,
    backgroundColor: colors.palette.blue191
  },
  HomeMoneyBag: {
    height: 72,
    width: 72,
    marginRight: 0,
    marginTop: Device.isAndroid ? 5 : 0
  },
  HomeTotalReward: {
    fontSize: 30
  },
})
