import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'flex-end'
  },
  ModalContainer: {
    backgroundColor: colors.palette.blue161,
    height: Device.screenHeight / 2,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    paddingBottom: 40,
  },
  Notch: {
    height: 2,
    backgroundColor: colors.palette.white,
    width: 24,
    marginBottom: 16
  },
  ModalHeader: {
    alignItems: 'center',
    borderBottomWidth: 0.5,
    paddingVertical: 14,
    borderColor: colors.palette.blue1D2
  },
  Heading: {
    fontSize: 16,
    color: colors.palette.greyA6A,
  },
  ScrollContainer: {
    paddingHorizontal: 16,
    flex: 1
  },
  CategoryButton: {
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderColor: colors.palette.blue1D2
  },
  Title: {
    fontSize: 16,
    color: colors.palette.greyD3D,
  }
})
