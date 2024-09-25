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
export const pokerTableLightColors = {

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
  sideDrawerHeaderTextColorV2: palette.blue04,
  sideDrawerHeaderBackgroundColorV2: palette.white,
  sideDrawerHeaderDarkBackgroundColorV2: palette.white,
  sideDrawerBackgroundColorV2: palette.white,
  sideDrawerContentBackgroundColorV2: palette.blueF4,
  sideDrawerSeparatorColorV2: palette.black05,
  sideDrawerLabelColorV2: palette.greyA6A,
  sideDrawerContentTextColorV2: palette.black00,
  sideDrawerSecondaryContentTextColorV2: palette.grey4D5,
  sideDrawerContentHighlightBackgroundColorV2: palette.blueCDE,
  sideDrawerContentHighlightBorderColorV2: palette.blue100
}
