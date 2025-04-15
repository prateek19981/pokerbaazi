import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    justifyContent: 'space-between',
    flex: 1
  },
  BankDetailsContainer: {
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    width: '100%'
  },
  BankDetailsSubText: {
    fontSize: 11,
    color: colors.palette.black80
  },
  FontMedium: {
    fontFamily: fonts.medium
  },
  InfoContainer: {
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.whiteF8F
  },
  InfoText: {
    fontSize: 12,
    color: colors.palette.black212
  }
}))
