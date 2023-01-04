import { ImageStyle } from "@components"
import { colors, fonts } from "@theme"
import { Device } from "@utils"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  CardContainer: {
    minHeight: 290,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 14,
    paddingVertical: 13
  },
  ImageContainer: {
    height: 85,
    width: 85,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Thumbnail: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  PlayIcon: {
    position: 'absolute'
  } as ViewStyle,

  DetailContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between'
  } as ViewStyle,

  LessonTitle: {
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  LessonNumber: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41
  } as TextStyle,

  ArrowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: 18
  } as ViewStyle,
  Container: {
    alignContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey4E4,
    flexDirection: 'row',
  } as ViewStyle,
  VideoContainer: {
    height: Device.horizontalScale(181),
    borderRadius: 4,
  },
  Title: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey41
  },
  Description: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.grey41
  }
})
