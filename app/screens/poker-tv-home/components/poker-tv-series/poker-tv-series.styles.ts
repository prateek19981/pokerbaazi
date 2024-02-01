import { StyleSheet } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { SECTION_VERTICAL_MARGIN } from '@constants'

export const styles = StyleSheet.create({
  Button: {
    height: 32,
    width: 84,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    borderRadius: 8,
  },
  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginVertical: 16
  },
  SeriesHeader: {
    width: Device.screenWidth,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: SECTION_VERTICAL_MARGIN
  },
  Title: {
    color: colors.palette.greyF9E,
    fontSize: 16,
    fontFamily: fonts.medium,
  },
  TitleContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  // SectionContainer: { marginBottom: 20 },
  // TitleContainer: { flex: 1, marginTop: 10 },
  // Title: { flex: 1, color: colors.palette.white, fontSize: 16, fontFamily: fonts.medium },
  ButtonsContainer: { flexDirection: 'row' },
  LeftButton: { marginTop: 16, marginRight: 16 },
  RightButton: { marginTop: 16 },
  ButtonText: { color: colors.palette.grey646 },
  SeriesLogo: { height: 80, width: 80 },
  ActiveLabel: { color: colors.palette.white },
  ActiveButton: { borderColor: colors.palette.white },
  ListContainer: { marginVertical: 5, },
  ListContentContainer: { paddingLeft: 16, paddingRight: 6 },
  Gap: {
    height: 16
  }
})
