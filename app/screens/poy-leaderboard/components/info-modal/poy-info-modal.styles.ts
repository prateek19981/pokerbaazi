import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  },

  InfoDetailsContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.black0E1,
    borderColor: colors.palette.black0E1,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },

  InfoHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderBottomColor: colors.palette.greyE9E,
    borderBottomWidth: 1,
    paddingBottom: 24
  },

  InfoIcon: {
    height: 34,
    width: 40,
    marginRight: 16
  },

  InfoTitle: {
    paddingBottom: 16,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  },

  InfoSubTitle: {
    backgroundColor: colors.palette.black252,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 16,
    fontSize: 12,
    color: colors.palette.white
  }
}))
