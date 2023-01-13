import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ChapterContainer: {
    paddingBottom: 24
  } as ViewStyle,
  Container: {
    flex: 1
  },

  ImageBackgroundContainer: {
    flexGrow: 1,
  },

  MainDescriptionText: {
    fontSize: 15,
    color: colors.palette.white,
    textAlign: 'center',
    marginTop: 15,
    paddingHorizontal: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  VideoListContainer: {
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 27
  },

  VideoContainer: {
    marginVertical: 8
  },

  ImageContainer: {
    marginHorizontal: 16,
    alignItems: 'center',
    marginBottom: 14
  },

  Image: {
    width: 170,
    height: 47
  },
  DownloadContainer: {
    paddingHorizontal: 80,
    marginBottom: 40,
  },
  DownloadButton: {
    backgroundColor: colors.palette.green22,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4
  },
  DownloadText: {
    color: colors.palette.white,
    fontSize: 12
  },
  DownloadSubText: {
    color: colors.palette.greyBDB,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 4
  },
  LearnPokerBanner: {
    marginHorizontal: 11,
    marginBottom: 60,
    justifyContent: 'center',
  }
})
