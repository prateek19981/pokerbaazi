import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      height: 80,
      borderRadius: 8,
      marginVertical: 6,
      backgroundColor: colors.cardViewBackgroundColor,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      marginHorizontal: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    BlindsContainer: {
      flexDirection: 'row',
      flex: 1,
    },
    BlindsTextContainer: {
      justifyContent: 'center',
      paddingLeft: 12,
      flex: 1,
    },
    BlindIcon: {
      width: 16,
      height: 16,
    },
    ArrowIcon: {
      width: 20,
      height: 20,
      paddingRight: 8,
    },
    BindsPointsContainer: {
      flexDirection: 'row',
      paddingTop: 2,
    },
    MainIcon: {
      width: 48,
      height: 48,
    },
    BlindNameText: {
      fontSize: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.grey373,
    },
    BlindValueText: {
      fontSize: 12,
      color: colors.palette.grey373,
      marginLeft: 3,
    },
  })
