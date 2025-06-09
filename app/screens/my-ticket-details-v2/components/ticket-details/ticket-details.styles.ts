import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const IMAGE_SIZE = 24

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingBottom: 20
  } as ViewStyle,

  SourceContainer: {
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: colors.palette.grayF6
  } as ViewStyle,

  SourceText: {
    color: colors.palette.grey7C,
    fontSize: 10,
    lineHeight: 12,
    paddingTop: 8
  } as TextStyle,

  PlayTourneyWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12
  } as ViewStyle,

  RemainingTickets: {
    padding: 4,
    borderRadius: 4,
    marginBottom: 4,
    backgroundColor: colors.palette.yellowFEF,
    alignSelf: 'flex-start'
  } as ViewStyle,

  HideContainer: {
    opacity: 0
  } as ViewStyle,

  TicketsText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.yellow635,
    fontFamily: fonts.medium
  } as TextStyle,

  RefundBtn: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    padding: 6,
    paddingLeft: 8
  } as ViewStyle,

  RefundText: {
    color: colors.headerColor,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  ChevronIcon: {
    transform: [{
      rotate: '180deg'
    }]
  } as ImageStyle,

  PlayText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  SeparatorSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12
  } as ViewStyle,

  SeparatorText: {
    color: colors.palette.grey9D,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  ListHeaderWrapper: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    marginTop: 12
  } as ViewStyle,

  ListFooterWrapper: {
    paddingHorizontal: 16
  } as ViewStyle,

  DetailContainer: {
    flex: 1,
    paddingBottom: 10
  } as ViewStyle,

  OtherTournamentsCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.palette.grey200
  } as ViewStyle,

  CTALeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  TicketIcon: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle,

  CTAText: {
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle,

  DisabledCTA: {
    backgroundColor: colors.palette.grayF6
  } as ViewStyle,

  DisabledRefundBtn: {
    color: colors.palette.greyB8B
  } as TextStyle | ImageStyle,

  DisabledTourneyBtn: {
    borderWidth: 2,
    backgroundColor: colors.palette.grayDA
  } as ViewStyle,

  DisabledTourneyCard: {
    opacity: .6
  } as ViewStyle,

  HistoryDescriptionContainer: {
    gap: 4
  } as ImageStyle,

  HistoryDescriptionText: {
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  CrossIcon: {
    marginTop: 0
  } as ImageStyle,

  TicketLoader: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LoaderText: {
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,

  LoaderSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  DisabledText: {
    color: colors.palette.grey9D
  } as TextStyle

})
