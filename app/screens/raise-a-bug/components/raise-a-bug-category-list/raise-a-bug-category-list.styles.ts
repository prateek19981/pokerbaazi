import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CategoryContainer: {
    marginVertical: 24,
    paddingHorizontal: 16
  },
  BugCategoryContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  CategoryListTitle: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 16
  },
  CategoryButton: {
    height: 64,
    width: '47%',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 8,
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black10,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10
  },
  CategorySelected: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.blueF4
  },
  Bullet: {
    height: 48,
    width: 48,
    borderRadius: 8,
    backgroundColor: colors.palette.greyF2,
    marginRight: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  BulletSelected: {
    backgroundColor: colors.palette.white
  },
  CategoryTitle: {
    color: colors.palette.black80,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18,
    flex: 1
  },
  CategoryTitleSelected: {
    color: colors.palette.blue7B3,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18
  },
})
