import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const TICKET_HEIGHT = 28
const TICKET_CROP_DIAM = 8
const TICKET_COMPLETED_CROP_DIAM = 14

const VERTICAL_OFFSET = 50
const MARGIN_OFFSET = 16

export const styles = StyleSheet.create({
  MainContainer: {
    elevation: 2,
    shadowColor: colors.palette.greyShadow,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.4,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    top: -VERTICAL_OFFSET,
    marginBottom: MARGIN_OFFSET,
  } as ViewStyle,

  TicketStatusContainer: {
    borderRadius: 12,
    padding: 12,
    backgroundColor: colors.palette.white,
    elevation: 4,
    shadowColor: colors.palette.greyShadow,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.6,
    zIndex: 4
  } as ViewStyle,

  TicketHeading: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey5B5
  } as TextStyle,

  TicketsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: TICKET_COMPLETED_CROP_DIAM + 2
  } as ViewStyle,

  TicketView: {
    minHeight: TICKET_HEIGHT,
    aspectRatio: 1,
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.blueEFF6,
    minWidth: TICKET_COMPLETED_CROP_DIAM + 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TicketText: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.black00
  } as TextStyle,

  CompletedTicketText: {
    color: colors.palette.white
  } as TextStyle,

  CompletedTicketBgColor: {
    backgroundColor: colors.palette.blue06
  } as ViewStyle,

  RegisteredTicketBgColor: {
    backgroundColor: colors.palette.blueB5D
  } as ViewStyle,

  MaskedTicketView: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center'
  } as ViewStyle,

  TicketCrop: {
    position: 'absolute',
    borderRadius: TICKET_CROP_DIAM,
    width: TICKET_CROP_DIAM,
    height: TICKET_CROP_DIAM,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TicketTopCrop: {
    top: -(TICKET_CROP_DIAM * 0.5)
  } as ViewStyle,

  TicketBottomCrop: {
    bottom: -(TICKET_CROP_DIAM * 0.5)
  } as ViewStyle,

  TicketCompletedCrop: {
    width: TICKET_COMPLETED_CROP_DIAM,
    height: TICKET_COMPLETED_CROP_DIAM,
    top: -(TICKET_COMPLETED_CROP_DIAM * 0.5),
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  StatusLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TicketStatusCircle: {
    backgroundColor: colors.palette.blueEFF6,
    height: 12,
    width: 12,
    borderRadius: 8
  } as ViewStyle,

  TicketStatusText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey9D,
    marginLeft: 4
  } as TextStyle,

  LeaderboardView: {
    backgroundColor: colors.palette.blueEFF6,
    minHeight: VERTICAL_OFFSET,
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    zIndex: -1,
    bottom: -VERTICAL_OFFSET + MARGIN_OFFSET * 0.5,
  } as ViewStyle,

  LeaderboardBadge: {
    width: 14,
    height: 22
  } as ImageStyle,

  RankText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black00,
    marginHorizontal: 8,
    flex: 1
  } as TextStyle,

  RankDescText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black00
  } as TextStyle
})
