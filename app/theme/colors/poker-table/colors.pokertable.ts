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
  modalRevampBackgroundColor: palette.black0E1,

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
  sideDrawerHeaderTextColorV2: palette.greyF2,
  sideDrawerHeaderLabelColorV2: palette.greyB38,
  sideDrawerHeaderBackgroundColorV2: palette.black252,
  sideDrawerHeaderDarkBackgroundColorV2: palette.black61B,
  sideDrawerBackgroundColorV2: palette.black0E1,
  sideDrawerContentBackgroundColorV2: palette.blueE2C,
  sideDrawerSeparatorColorV2: palette.grey384,
  sideDrawerLabelColorV2: palette.greyA6A,
  sideDrawerContentTextColorV2: palette.white,
  sideDrawerSecondaryContentTextColorV2: palette.greyBDB,
  sideDrawerContentHighlightBackgroundColorV2: palette.black1B,
  sideDrawerContentHighlightBorderColorV2: palette.blue100,
  textBackgroundColor: palette.lightBlue200
}
