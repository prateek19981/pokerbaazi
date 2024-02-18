import { palette } from '../../palette'

/**
 * Roles for colors.  Prefer using these over the palette.  It makes it easier
 * to change things.
 *
 * The only roles we need to place in here are the ones that span through the app.
 *
 * If you have a specific use-case, like a spinner color.  It makes more sense to
 * put that in the <Spinner /> assets.
 */
export const pokerTableColors = {

  modalBackgroundColor: palette.black22,
  modalBorderColor: palette.black1A,

  modalHeaderBackgroundColor: palette.black101,
  modalHeaderTextColor: palette.white,

  modalContentTextColor: palette.white,
  modalContentAlternateTextColor: palette.greyBDB,

  modalButtonBackgroundColor: palette.black2D,
  modalButtonPositiveBackgroundColor: palette.green04,
  modalButtonNegativeBackgroundColor: palette.redAE3,
  modalButtonNeutralBackgroundColor: palette.orange15,

  modalButtonTextColor: palette.white,

  noteHeadingTextColor: palette.greyA6A,
  noteTextColor: palette.grey909,
  noteSeparatorColor: palette.grey08,

  // New Modal Colors
  modalBackgroundColorV2: palette.black181F,
  modalBorderColorV2: palette.transparent,
  modalHeaderBackgroundColorV2: palette.black181F,
  modalHeaderTextColorV2: palette.greyF2,
  modalContentBackgroundColorV2: palette.black212A,
  modalListHeaderBackgroundColorV2: palette.black181C,
  modalListSeparatorColorV2: palette.white008,
  modalListBorderColorV2: palette.white004,
  modalContentTextColorV2: palette.greyBDB,
  modalContentAlternateTextColorV2: palette.greyF2,
  modalSeparatorColorV2: palette.whiteT08,
  modalContentHighlightBackgroundColorV2: palette.black1B,
  modalContentHighlightBorderColorV2: palette.blue100,
  sideDrawerHeaderBackgroundColorV2: palette.black252,
  sideDrawerBackgroundColorV2: palette.black0E1,
}
