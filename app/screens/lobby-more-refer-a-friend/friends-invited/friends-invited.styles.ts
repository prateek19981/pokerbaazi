import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
    paddingBottom: 6
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    height: Device.screenHeight - (Device.screenHeight / 1.5)
  } as ViewStyle,

  FriendReferralStage: {
    flexDirection: 'row',
    marginTop: 27,
  } as ViewStyle,

  CardView: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    paddingVertical: 4,
  } as ViewStyle,

  AnimationContainer: {
    marginHorizontal: 27,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  TopContent: {
    flex: 1,
  } as ViewStyle,

  MiddleContent: {
    flex: 1,
  } as ViewStyle,

  ContentValue: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.palette.black27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
  } as TextStyle,

  MoneyEarned: {
    marginRight: 5,
    height: 16,
    width: 16,
  } as ImageStyle,

  ShareButton: {
    marginRight: 20,
    height: 16,
    width: 16,
  } as ImageStyle,

  RowCentered: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NudgeButtonContainer: {
    height: '100%',
    width: 25,
    justifyContent: "center",
    marginRight: 10
  },

  NoOfDaysText: {
    fontSize: 10,
    color: colors.palette.red49
  },

  FilterView: {
    marginTop: 15,
    marginBottom: 12,
    marginLeft: 17
  },

  MV10: {
    marginVertical: 15
  },

})
