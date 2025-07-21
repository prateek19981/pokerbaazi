import { MY_TICKETS_MAX_BAR_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle, ImageStyle, StyleSheet } from 'react-native'

const IMAGE_SIZE = 108
const ICON_SIZE = 24

export const styles = StyleSheet.create({

  Container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.palette.white,
    flex: 1
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20,
    top: MY_TICKETS_MAX_BAR_HEIGHT + 48
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
    gap: 10
  } as ViewStyle,

  EmptyTextContainer: {
    alignItems: 'center',
    gap: 4
  } as ViewStyle,

  EmptyText: {
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  EmptyDescription: {
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  TicketImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle,

  ButtonsContainer: {
    marginTop: 16
  } as ViewStyle,

  EarnText: {
    textAlign: 'left',
    fontSize: 14,
    width: '100%',
    fontFamily: fonts.semibold
  } as TextStyle,

  BottomBtns: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 4,
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: colors.palette.white,
    shadowOffset: {
      width: 2,
      height: 2
    },
    shadowColor: colors.palette.grey200,
    shadowRadius: 4,
    shadowOpacity: 0.4,
    borderRadius: 8,
    elevation: 2
  } as ViewStyle,

  LeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  } as ViewStyle,

  ButtonImage: {
    width: ICON_SIZE,
    height: ICON_SIZE
  } as ImageStyle,

  BtnText: {
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})