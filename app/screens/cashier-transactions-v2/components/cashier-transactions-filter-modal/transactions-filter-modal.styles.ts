import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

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
    paddingVertical: 12,
    flex: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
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
  FilterHeading: {
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingRight: 35
  },
  FilterHeadingText: {
    color: colors.palette.black80,
    // flex: 1
  },

  TickIcon: {
    position: 'absolute',
    right: 8,
    top: 0,
    bottom: 0,
    justifyContent: 'center'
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
  Flex1: {
    flex: 1
  },
  FilterRow: {
    marginLeft: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FilterRowText: {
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
    // flex: 0.3,
    backgroundColor: colors.palette.greyF2,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1
  },
  FilterRowContainer: {
    // flex: 0.7
    flex: 1
  },

  DateContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    height: 40,
    width: 160
  },

  DateText: {
    color: colors.palette.black212
  },
  IconContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },

  DateSeparator: {
    marginVertical: 8,
  },

  CustomDateContainer: {
    marginTop: 4,
    marginBottom: 16,
    marginLeft: 44
  },

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  },

  PickerModal: {
    justifyContent: 'center'
  },
})
