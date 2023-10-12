import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  QuestionContainer: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Title: {
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    fontSize: 15 * Device.tableScale,
    marginLeft: 10,
  },

  QuestionText: {
    flex: 1,
    flexWrap: 'wrap',
    color: colors.palette.greyE9E,
    fontSize: 15 * Device.tableScale,
    width: Device.screenWidth,
  } as TextStyle,

  ExpandIcon: {
    marginLeft: 16,
    height: 16,
    marginTop: 2
  },

  AnswerContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
  } as ViewStyle,

  Divider: {
    height: 8,
    width: '100%',
    backgroundColor: colors.palette.blue091,
    marginTop: 15 * Device.tableScale,
    marginBottom: 20 * Device.tableScale
  },
  FaqHeading: {
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    fontSize: 18 * Device.tableScale,
    paddingHorizontal: 20,
    marginBottom: 4 * Device.tableScale,
  },

  FaqContent: {
    fontSize: 14 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
  }
})
