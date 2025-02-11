import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@components'

export const makeStyles = createStyleSheet((colors) => ({
  MainContainer: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderRow: {
    marginVertical: 32,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold,
    letterSpacing: 1.12
  },
  HeaderGradient: {
    height: 1,
    flex: 1
  },
  VerticleLines: {
    marginHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FirstLine: {
    backgroundColor: colors.palette.black020,
    height: 5,
    width: 1,
    marginHorizontal: 2
  },
  SecondLine: {
    backgroundColor: colors.palette.black020,
    height: 9,
    width: 1,
    marginHorizontal: 2
  },
  ThirdLine: {
    backgroundColor: colors.palette.black020,
    height: 13,
    width: 1,
    marginHorizontal: 2
  },
  RightPart: {
    transform: [{ rotateZ: '180deg' }],
    flexDirection: 'row',
    alignItems: 'center'
  },
  AICCard: {
    marginTop: 30 + HEADER_HEIGHT,
    width: 235,
    height: 346
  },
  AICCardBg: {
    width: Device.screenWidth,
    height: 400,
    position: 'absolute',
    top: 0,
    left: 0
  },
  AICCardContainer: {
    alignItems: 'center'
  },
  PowerUpCard: {
    height: 167,
    marginHorizontal: 16
  },
  CardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8
  }
}))
