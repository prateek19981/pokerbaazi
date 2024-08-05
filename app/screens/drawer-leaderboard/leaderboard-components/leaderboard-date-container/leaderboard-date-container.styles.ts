import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.transparent,
    height: 64,
    alignItems: 'center',
    overflow: 'hidden',
  },
  DateContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    height: '100%'
  },
  timeContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    height: '100%',
  },
  title: {
    fontSize: 10,
    color: colors.palette.whiteT80,
    alignSelf: 'flex-start',
    fontFamily: fonts.regular,
  },
  values: {
    fontSize: 12,
    color: colors.text,
    fontFamily: fonts.semibold,
    marginTop: 2,
  },
  DividerContainer: {
    flex: 0.06,
    justifyContent: 'center',
  },
  DividerTriangle: {
    height: 64,
    width: 20,
    backgroundColor: colors.transparent,
    position: 'absolute',
    transform: [{ translateX: -10 }],
    borderTopWidth: 32,
    borderBottomWidth: 32,
    borderLeftWidth: 20,
    borderLeftColor: colors.transparent,
  },
  DividerImage: {
    alignSelf: 'center',
    position: 'absolute',
    height:65,
    width:62,
    left: 0,
    transform: [{ translateX: -40 }]
  }
})
