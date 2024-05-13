import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors) =>
  StyleSheet.create({
    Container: {
      paddingHorizontal: 16,
      paddingTop: 35,
      paddingBottom: 9,
      overflow: 'visible'
    },
    ProgressBarContainer: {
      height: 10,
      backgroundColor: colors.palette.gre7A7,
      borderRadius: 16,
      overflow: 'visible',
      justifyContent: 'center'
    },
    ProgressBar: {
      height: '100%',
      backgroundColor: colors.palette.orange,
      borderRadius: 16,
    },
    Milestone: {
      position: 'absolute',
      top: -10,
      width: 29,
      height: 29,
      borderRadius: 70.4,
      backgroundColor: colors.palette.orange,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 3.143,
      borderColor: colors.palette.white
    },
    MilestoneText: {
      color: colors.palette.white,
      fontSize: 9,
      fontFamily: fonts.bold
    },
    LabelsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    Label: {
      color: colors.palette.black212,
      fontSize: 10,
      fontFamily: fonts.semibold
    },
    RightLabel: {
      position: 'absolute',
      right: 0,
      alignItems: 'flex-end'
    },
    LeftLabel: {
      alignItems: 'center'
    },
    LabelIndicator: {
      backgroundColor: colors.palette.greyD9,
      width: 1,
      height: 10,
      marginVertical: 2,
      marginRight: 3,
      marginLeft: 3,
    },

    ProgressValueContainer: {
      position: 'absolute',
      top: -31,
      overflow: 'visible',
    },

    ProgressValueBg: {
      paddingVertical: 3,
      minHeight: 20,
      paddingHorizontal: 7,
      marginLeft: -14,
      backgroundColor: colors.palette.gray37,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center'
    },
    ProgressValueText: {
      color: colors.palette.gold9A,
      fontSize: 10,
      fontFamily: fonts.semibold,
      marginLeft: 3
    },
    CoinsIcon: {
      width: 14,
      height: 14
    },
    StarsIcon: {
      position: 'absolute',
      top: -17,
      right: -9,
      width: 24,
      height: 24
    },
    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    TriangleContainer: {
      position: 'absolute',
      top: -12,
      width: 10,
      height: 5,
      marginLeft: -5
    },

    Triangle: {
      width: 10,
      height: 5,
      backgroundColor: colors.palette.transparent,
      borderStyle: "solid",
      borderLeftWidth: 4,
      borderRightWidth: 4,
      borderTopWidth: 8,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderTopColor: colors.palette.gray37,
    },
  })
