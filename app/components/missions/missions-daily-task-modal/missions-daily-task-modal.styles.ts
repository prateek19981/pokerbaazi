import { StyleSheet } from 'react-native'

import { fonts } from "@theme"
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  ContainerStyle: {
    justifyContent: 'flex-end',
  },
  ModalContainer: {
    backgroundColor: colors.palette.blue161,
    maxHeight: Device.screenHeight * 0.7,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    paddingBottom: 16
  },
  ModalHeader: {
    height: 48,
    backgroundColor: colors.palette.blue191,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    paddingLeft: 20,
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 18,
    marginRight: 8
  },
  ListContainer: {
    maxHeight: Device.screenHeight * 0.7,
    paddingBottom: 50
  }
})
