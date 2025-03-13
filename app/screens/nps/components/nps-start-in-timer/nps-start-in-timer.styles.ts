import { HEADER_HEIGHT } from '@components'
import { createStyleSheet } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    marginTop: HEADER_HEIGHT,
    backgroundColor: colors.palette.shadowColor,
    paddingVertical: 12,
    marginBottom: 16,
    alignItems: 'center'
  },

  StartsInBadgeView: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: 170,
    height: 51
  }
}))
