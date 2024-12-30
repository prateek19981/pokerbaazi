import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue67
  },
  FaqIcon: {
    width: 64,
    height: 64
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Flex1: {
    flex: 1
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginLeft: 27,
    marginRight: 42
  },
  HeaderText: {
    color: colors.palette.white,
    fontSize: 20,
    fontFamily: fonts.bold
  },
  HeaderSubText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.bold,
    marginTop: 24
  },
  ScrollView: {
    marginTop: 22,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20
  },
  ScrollViewContentContainer: {
    paddingTop: 16,
    paddingBottom: 30
  },
  ItemContainer: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  Title: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 20
  },
  AnswerText: {
    color: colors.palette.blue67,
    fontSize: 12,
    marginTop: 8,
    lineHeight: 20
  },
  KnowMoreButton: {
    marginTop: 8
  },
  KnowMoreText: {
    color: colors.palette.blueF7,
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 20
  }
})
