import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    width: '30%',
  },
  Amount: {
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.green0F,
  },
  Title: {
    fontSize: 12 * Device.tableScale,
    color: colors.palette.gre7A7,
    marginTop: 2,
  },
  FlexRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  InfoIcon: {
    height: 11,
    width: 11,
    marginBottom: 2,
    marginLeft: 2,
  },

  TooltipIcon: {
    paddingHorizontal: 3,
    marginBottom: 1,
  },

  TooltipText: {
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
  },

  ToolTipContainerStyle: {
    width: 'auto',
  },
})
