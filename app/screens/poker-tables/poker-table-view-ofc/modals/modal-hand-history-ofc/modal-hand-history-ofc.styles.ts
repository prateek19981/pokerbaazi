import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const MODAL_WIDTH = Math.min(Device.screenWidth * 0.8, 350)

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    width: MODAL_WIDTH,
    backgroundColor: colors.modalHeaderBackgroundColor
  },

  SafeAreaContainer: {
    height: '100%',
    backgroundColor: colors.modalHeaderBackgroundColor
  },

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: colors.modalHeaderBackgroundColor
  },
  HeaderTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16
  },
  HandHistoryIconContainer: {
    flexDirection: 'row'
  },
  HeaderText: {
    marginTop: 4,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 23,
    marginLeft: 6
  },
  IdContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8
  },
  HandId: {
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '400'
  },
  HandIdText: {
    color: colors.palette.grey82,
    fontSize: 12,
    fontWeight: '400',
    marginLeft: 5
  },

  FooterContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    padding: 8,
    paddingTop: 14,
    alignItems: 'center'
  },
  HandSummary: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.palette.white
  },
  HandNavigationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20
  },

  totalHistoryWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  RecordHelper: {
    width: Device.screenWidth * 0.33,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  RecordText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  RecordHelperText: {
    color: colors.palette.grey9E,
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  Icon: {
    height: 30,
    width: 30,
    resizeMode: 'contain'
  },

  TotalHistoryWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },

  HandsCount: {
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    width: 80
  },

  HandHistoryContainer: {
    backgroundColor: colors.modalBackgroundColor
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle

})
