import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  AbsoluteLoader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
    backgroundColor: colors.palette.greyEDE,
  } as ViewStyle,

  VideoContainer: {
    backgroundColor: colors.palette.black00,
    height: Device.horizontalScale(211),
  } as ViewStyle,

  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingHorizontal: 17,
    marginTop: 22,
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey41,
  } as TextStyle,

  DescriptionHeading: {
    fontFamily: fonts.medium,
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as TextStyle,

  Description: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
  } as TextStyle,

  ReadMore: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.blue28,
  } as TextStyle,

  PostVideoHeader: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    marginTop: 24,
    marginBottom: 16,
  } as TextStyle,

  QuizTile: {
    height: 117,
    paddingHorizontal: 17,
    borderRadius: 10,
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 0.5,
    marginVertical: 29,
  } as ViewStyle,

  ThankYou: {
    lineHeight: 21.6,
    fontWeight: '500',
    fontSize: 20,
    textAlign: 'center',
    marginTop: 32,
    color: colors.palette.white,
  } as TextStyle,

  ThankYouReVisit: {
    lineHeight: 21.6,
    fontWeight: '500',
    fontSize: 20,
    textAlign: 'left',
    marginTop: 32,
    color: colors.palette.white,
  } as TextStyle,

  ThankYouPromotionalCard: {
    marginHorizontal: 17.5,
    marginVertical: 29,
  } as ViewStyle,

  StarContainer: {
    flexDirection: 'row',
    marginHorizontal: 101,
    justifyContent: 'space-between',
    marginTop: 24,
  } as ViewStyle,

  StarContainerFilled: {
    flexDirection: 'row',
    marginHorizontal: 125,
    justifyContent: 'space-between',
    marginTop: 24,
  } as ViewStyle,

  IconStyle: {
    height: 25,
    width: 25,
  } as ViewStyle,

  NextHeading: {
    marginHorizontal: 25,
    color: colors.palette.grey41,
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 16,
  } as TextStyle,

  NextItemContainer: {
    marginHorizontal: 22.5,
    marginBottom: 20,
  } as ViewStyle,

  ScrollContainer: {
    marginTop: 24,
    marginHorizontal: 22.5,
    marginBottom: 20,
  } as ViewStyle,

  ScrollContainerAfterRating: {
    marginTop: 36,
    marginHorizontal: 22.5,
    marginBottom: 20,
  } as ViewStyle,

  ContainerVideoCard: {
    alignContent: 'center',
  } as ViewStyle,

  ImageContainer: {
    height: 85,
    width: 85,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Thumbnail: {
    height: 181,
    width: '100%',
    overflow: 'hidden',
    borderRadius: 8,
  } as ImageStyle,

  PlayIcon: {
    // justifyContent:'center',
    position: 'absolute',
  } as ViewStyle,

  DetailContainer: {
    overflow: 'hidden',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  LessonTitle: {
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  LessonNumber: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey99,
  } as TextStyle,

  Status: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 10,
  } as ViewStyle,

  Duration: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
  } as TextStyle,

  DurationWithoutViewMore: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
    marginTop: 12,
  } as TextStyle,

  BlankView: { flex: 1 } as ViewStyle,

  ViewMore: {
    alignSelf: 'flex-end',
    fontSize: 9,
    lineHeight: 12,
    marginTop: 4,
    backgroundColor: colors.palette.greyE1E,
    paddingHorizontal: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as TextStyle,

  TitleContainer: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TickIcon: {
    marginRight: 5,
  } as ViewStyle,

  GameCardImage: { borderRadius: 16, overflow: 'hidden' } as ViewStyle,

  GameCardImageContainer: { marginTop: 16 },

  UpcomingVideoContainer: { backgroundColor: colors.palette.white, borderRadius: 8, padding: 16 },

  UpcomingVideoContainerDescription: { fontSize: 14, alignSelf: 'flex-start', marginTop: 16 },

  UpcomingVideoContainerTitle: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },

  NextVideoTitle: { fontSize: 12, alignSelf: 'flex-start', color: colors.palette.grey999 },

  NextVideoDuration: { fontSize: 12, alignSelf: 'flex-start', marginTop: 6 },

  ThankYouBG: { height: 263, width: '100%', position: 'absolute' },

  RatingContainer: { alignItems: 'flex-start' },

  ThankYouRatingSection: { marginLeft: 24 },

  StarContainerReVisit: { flexDirection: 'row', marginTop: 18 },

  StarContainerInnerReVisit: { flexDirection: 'row', marginRight: 10 },

  StarSection: { alignSelf: 'flex-start' },

  VideoRated: { color: colors.palette.white, alignSelf: 'center', fontSize: 14 },

  VideoRatedInfoContainer: { flexDirection: 'row', marginTop: 14 },

  VideoRatedTitle: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },

  VideoRatedTitleText: { color: colors.palette.white, marginLeft: 4, fontSize: 14, width: 70 },

  VideoRatedDuration: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },

  VideoRatedDurationText: { color: colors.palette.white, marginLeft: 4, fontSize: 14 },

  IndividualRatingText: { color: colors.palette.white, alignSelf: 'center', marginTop: 11, fontSize: 14 },

  ThankYouFirstVisitVideoInfoContainer: { flexDirection: 'row', alignSelf: 'center', marginTop: 8 },

  ThankYouFirstVisitVideoInfoTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
})
