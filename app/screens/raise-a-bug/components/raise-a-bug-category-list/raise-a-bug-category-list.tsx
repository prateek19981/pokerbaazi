import React, { memo } from 'react'
import { styles } from './raise-a-bug-category-list.styles'
import { CustomPressable, CustomFastText, CustomView, CustomImage } from '@components'
import { translate } from '@translate'
import { images } from '@utils'
import { RAB_CATEGORIES, RAISE_A_BUG_CATEGORIES } from '@constants'

type CategoryItem = { id: string, label: string, iconName: string }

interface RaiseABugCategoryItemProps {
  activeCategory: string
  onPressCategoryItem: FunctionType
  item: CategoryItem
}

const RaiseABugCategoryItem = memo((props: RaiseABugCategoryItemProps) => {
  const { activeCategory, onPressCategoryItem, item } = props
  const isSelected = item.id === activeCategory
  return (
    <CustomPressable animated={false} onPress={() => onPressCategoryItem(item.id)} style={[styles.CategoryButton, isSelected && styles.CategorySelected]}>
      <CustomView style={[styles.Bullet, isSelected && styles.BulletSelected]}>
        <CustomImage source={images[item?.iconName || '']} height={36} width={36} />
      </CustomView>
      <CustomFastText numberOfLines={2} style={[styles.CategoryTitle, isSelected && styles.CategoryTitleSelected]}>{item.label}</CustomFastText>
    </CustomPressable>
  )
})

const CategoryList = ({ activeCategory, onPressCategoryItem }:CategoryListProps) => {

  const renderCategories = (item: CategoryItem) => (
    <RaiseABugCategoryItem
      key={`rab-category-item-${item.id}`}
      item={item}
      activeCategory={activeCategory}
      onPressCategoryItem={onPressCategoryItem}
    />
  )

  return (
    <CustomView style={styles.CategoryContainer}>
      <CustomFastText style={styles.CategoryListTitle}>{translate(`raiseABug.selectCategory`)}</CustomFastText>
      <CustomView style={styles.BugCategoryContainer}>
        {RAB_CATEGORIES.map(item => renderCategories(item))}
      </CustomView>
    </CustomView>
  )
}

export const RaiseABugCategoryList = memo(CategoryList)

interface CategoryListProps {
    activeCategory: RAISE_A_BUG_CATEGORIES | '',
    onPressCategoryItem: FunctionType
}
