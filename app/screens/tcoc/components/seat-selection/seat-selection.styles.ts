import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    height: 600 * WIDTH_SCALE,
    width: '100%'
  },
  SeatSelectionContainer: {
    marginTop: 140 * WIDTH_SCALE,
    height: 397 * WIDTH_SCALE,
    width: 'auto',
    marginHorizontal: 16
  },
  SeatBannerImage: {
    flex: 1
  },
  ViewAll: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.white,
    paddingVertical: 12 * WIDTH_SCALE,
    marginHorizontal: 16 * WIDTH_SCALE,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20
  },
  TabCont: {
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    borderRadius: 8,
    paddingVertical: 4 * WIDTH_SCALE,
    paddingHorizontal: 12 * WIDTH_SCALE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  TabText: {
    color: colors.palette.grayBD,
    fontSize: 12,
    fontFamily: fonts.regular
  },
  TabsContainer: {
    flexDirection: 'row',
    marginTop: 55 * WIDTH_SCALE,
    marginHorizontal: 16 * WIDTH_SCALE,
    justifyContent: 'space-between',
    gap: 12,
    position: 'absolute',
    top: 0
  },
  TabContSelected: {
    backgroundColor: colors.palette.blue06,
    borderColor: colors.palette.blue06
  },
  TabTextSelected: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  BottomSheetCont: {
    justifyContent: 'flex-end'
  },
  SeatIcon: {
    color: colors.palette.grayBD,
    marginRight: 4
  },
  SeatIconSelected: {
    color: colors.palette.white
  }
})
