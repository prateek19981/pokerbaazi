import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  ListContainer: {
    width: '100%',
    padding: 20 * Device.tableScale,
  },
  BadBeatsHeaderContainer: {
    paddingBottom: 24,
    paddingTop: 4
  },

  BadBeatsHeaderTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  BadBeatsHeaderTitleContainerWithSubheading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  BadBeatsHeaderTitle: {
    fontWeight: '500',
    fontSize: 18 * Device.tableScale,
    color: colors.palette.greyF2,
    marginRight: 8,
  },

  BadBeatsHeaderSubtitle: {
    fontSize: 10.5 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.greyF2,
  },

  ViewAll: {
    fontSize: 14 * Device.tableScale,
    fontWeight: '400',
    color: colors.palette.greyF2,
    marginTop: 3,
    textDecorationLine: 'underline',
  },

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8
  },

  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  },

  ToolTipIcon: {
    marginTop: Device.isAndroid ? 3 : 0,
    padding: 4,
  },

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
})
