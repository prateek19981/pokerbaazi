import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: '92%',
    height: 300,
    backgroundColor: colors.palette.greyF5,
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 15,
  },

  Tab: {
    borderWidth: 1,
    borderRadius: 16,
    borderColor: colors.palette.brown0F,
    width: 80 * Device.tableScale,
    height: 32 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    overflow: 'hidden',
  },

  TabTitle: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.brown0F,
  },

  TabStyle: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    width: 0,
    height: '100%',
    left: 0,
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Video: {
    width: '100%',
    height: 230,
    marginVertical: 10
  }
})
