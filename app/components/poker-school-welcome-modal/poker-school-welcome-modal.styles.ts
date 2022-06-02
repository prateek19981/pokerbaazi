import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalStyle: {
    flexGrow: 1,
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ContentContainer: {
    paddingHorizontal: 24,
    backgroundColor: colors.palette.white,
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
  } as ViewStyle,

  CloseButtonContainer: {
    marginTop: 12,
    borderTopWidth: 3,
    borderColor: colors.palette.gray7A,
    alignSelf: 'center',
    opacity: 0.2,
    width: 40,
    marginBottom: 15
  } as ViewStyle,

  WelcomeText: {
    lineHeight: 19.2,
    fontSize: 16,
    alignSelf: 'center',
    paddingHorizontal: 10,
    marginHorizontal: 40,
    textAlign: 'center',
    color: colors.palette.grey7A,
  } as TextStyle,

  Message: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 16.8,
    color: colors.palette.grey70
  } as TextStyle,

  DashContainer: {
    flexGrow: 1,
    width: 56,
    alignItems: 'center'
  } as ViewStyle,

  DataContainer: {
    flex: 1,
    marginLeft: 17,
  } as ViewStyle,

  CourseInfoContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.palette.blueF0,
    paddingTop: 12,
    paddingBottom: 5,
    marginTop: 13,
    borderRadius: 4,
  } as ViewStyle,

  AI: {
    alignItems: 'center'
  } as ViewStyle,

  DashView: {
    height: 35,
    width: 56,
    alignItems: 'center'
  } as ViewStyle,

  GotItWrapper: {
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    padding: 10,
    marginTop: 24,
    borderRadius: 4,
    marginBottom: 34,
  } as ViewStyle,

  GotIt: {
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.5,
    color: colors.palette.white
  } as TextStyle,

  CourseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    marginHorizontal: 25
  } as ViewStyle,

  CourseHeaderText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey41
  } as TextStyle,

  PlaylistModal: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

  ListItemSeparator: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.grey4E4,
    opacity: 0.6,
    marginHorizontal: 25
  } as ViewStyle,

  CourseQuizTile: {
    backgroundColor: colors.palette.grey152
  } as ViewStyle,

  QuizTile: {
    borderWidth: 0,
    paddingHorizontal: 25
  } as ViewStyle,

  CourseLessonCard: {
    backgroundColor: colors.palette.grey152
  } as ViewStyle,

  LessonCard: {
    paddingHorizontal: 25,
    borderBottomWidth: 0
  } as ViewStyle,

  ChapterHeader: {
    paddingHorizontal: 25,
    paddingVertical: 16
  } as ViewStyle,

  HeaderText: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '500',
    fontFamily: fonts.regular,
    opacity: 0.5,
    color: colors.palette.grey41
  } as TextStyle,

  TopIconContainer: {
    marginTop: 34,
  } as ViewStyle,

  IconContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Icon: {
    top: 0,
    bottom: 0,
  } as ViewStyle,

  IconText: {
    color: colors.palette.black00,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 19.2
  } as TextStyle,

  IconSubText: {
    color: colors.palette.blue04,
    fontSize: 12,
    marginTop: 10,
    lineHeight: 14.4,
    marginLeft: 3.67
  } as TextStyle,

  IconDivider: {
    flexGrow: 1,
    left: 25,
    borderStyle: 'dashed',
    borderRightWidth: 4,
    height: 35,
    minWidth: 0,
    minHeight: 0
  } as ViewStyle,

  Dashed: {
    flexGrow: 1,
    borderStyle: 'dotted',
    borderColor: colors.palette.greyEC,
    borderWidth: 2,
    borderRadius: 0.5,
  } as TextStyle,

  DashedText: {
    flexDirection: 'column',
    color: colors.palette.grey,
    fontWeight: '900',
    textAlign: 'center',
    fontFamily: fonts.medium,
  } as TextStyle,

  KycSteps: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    color: colors.palette.greyFC,
    marginBottom: 5,
  } as TextStyle,

})
