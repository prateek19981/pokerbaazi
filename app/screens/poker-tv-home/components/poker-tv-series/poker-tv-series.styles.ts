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
    height: 1,
    width: Device.windowWidth - 32,
    alignSelf: 'center'
  },
  SeriesHeader: {
    width: Device.screenWidth,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: SECTION_VERTICAL_MARGIN
  },
  SectionContainer: { marginBottom: 20 },
  TitleContainer: { marginTop: 10 },
  Title: { color: colors.palette.white, fontSize: 16, fontFamily: fonts.medium },
  ButtonsContainer: { flexDirection: 'row' },
  LeftButton: { marginTop: 16, marginRight: 16 },
  RightButton: { marginTop: 16 },
  ButtonText: { color: colors.palette.grey646 },
  SeriesLogo: { height: 80, width: 80 },
  ActiveLabel: { color: colors.palette.white },
  ActiveButton: { borderColor: colors.palette.white },
  ListContainer: { marginVertical: 5, },
  ListContentContainer: { paddingLeft: 16, paddingRight: 6 }
})
