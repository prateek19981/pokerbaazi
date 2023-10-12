import { colors } from "@theme"
import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  Main: {
    flexDirection: 'row',
    width: '100%',
    aspectRatio: 10,
    backgroundColor: colors.palette.blueF1E,
  },
  ImageContainer: {
    width: '50%',
    aspectRatio: 3.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Image: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blueF1E,
  },
  ImageSel: {
    width: '50%',
    aspectRatio: 2.5
  },
  ImageStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blueF1E,
    marginTop: 6,
  },
  VideoPlayer: {
    width: '100%',
    aspectRatio: 7.01,
    position: 'absolute',
    top: 2,
    borderTopRightRadius: 10,
  }
})
