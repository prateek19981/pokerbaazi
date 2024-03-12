import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FilterModalContainer: {
    justifyContent: 'flex-end'
  },

  Dragger: {
    backgroundColor: isDark ? colors.palette.white : colors.palette.black00,
    height: 3,
    width: 53,
    marginTop: 10,
    marginBottom: 32,
    borderRadius: 16,
    alignSelf: 'center'
  },

  FilterModal: {
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },

  FiltersHeading: {
    fontSize: 16,
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    paddingHorizontal: 16
  },

  BottomCTAContainer: {
    paddingTop: 16,
    paddingBottom: 30,
    flexDirection: 'row',
    marginHorizontal: 16
  },
  Gap: {
    width: 16
  },

  Flex1: {
    flex: 1
  },

  ResetButton: {
    paddingVertical: 12,
    flex: 1,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ApplyButton: {
    // paddingVertical: 12,
    flex: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  },
  DisableBg: {
    backgroundColor: colors.palette.greyA6A
  },
  ResetText: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  ApplyText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  DownloadLoader: {
    height: 24
  },
  FilterHeading: {
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FilterHeadingText: {
    color: colors.palette.black80
  },
  SelectedFilterHeadingText: {
    color: colors.palette.black212,
    fontFamily: fonts.medium
  },
  SelectedFilter: {
    backgroundColor: colors.palette.white
  },
  SelectedFilterLine: {
    width: 4,
    // height: '100%',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: colors.palette.blue67,
    position: 'absolute',
    left: -2,
    top: 0,
    bottom: 0
  },
  CheckListContainer: {
    marginTop: 8
  },
  CheckListRow: {
    marginHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },
  CheckListRowText: {
    marginLeft: 12,
    color: colors.palette.black212
  },
  BottomBorder: {
    borderBottomColor: colors.palette.grey158,
    borderBottomWidth: 0.5
  },
  FilterDetailsContainer: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 196,
    marginTop: 20,
    borderColor: colors.palette.greyF2,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5
  },
  FilterHeadingContainer: {
    flex: 0.3,
    backgroundColor: colors.palette.greyF2,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1
  },
  FilterRowContainer: {
    flex: 0.7
  },
  HeadingContainer: {
    backgroundColor: colors.palette.grayF6,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },

  DatePickerContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 12,
    paddingRight: 12,
    backgroundColor: colors.palette.white
  },

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  },

  PickerModal: {
    justifyContent: 'center'
  },

  DateContainer: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    height: 40,
    backgroundColor: colors.palette.white
  },

  DateText: {
    color: colors.palette.black212
  },
  IconContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },

  DateSeparator: {
    marginHorizontal: 4,
  },

  CustomDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginHorizontal: 16,
  },
  Heading: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 8,
  } as TextStyle,

  SubHeading: {
    color: colors.palette.grey646,
    fontSize: 12,
  } as TextStyle,

  textAlignCenter: {
    textAlign: 'center',
  } as TextStyle,

  successView: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 45
  } as TextStyle,

  CircleTickIcon: {
    height: 40,
    width: 40,
    marginVertical: 20,
  },

  OkayButton: {
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderRadius: 8,
    marginTop: 30,
    width: '100%',
  } as ViewStyle,

  OkayButtonText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,
})
