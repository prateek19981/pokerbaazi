import React from 'react'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './poker-tv-featured-category.styles'
import { colors } from '@theme'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'

interface PTVFeaturedCategoryProps {
  category: any[]
  title: string
  configData: ObjectType
  tab: string // for plotline testids
  screenName: string // for clevertap
}

const CategoryItem: React.FC<{ index;category;tab;logEvent }> = ({ index, category, tab, logEvent }) => {
  const navigation = useNavigation()
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const onCategoryPress = (id: number, title: string): void => {
    logEvent?.(title)
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: id,
      title: title,
      groupType: 'category',
      from: selectedTab
    }))
  }

  return (
    <CustomLinearGradient
      testID={`featured-categories-${tab}-${index + 1}`}
      colors={[colors.palette.greyBorderE6, colors.palette.pinkF9E, colors.palette.greyBorderE6]}
      style={styles.GradientStyle}
    >
      <CustomTouchableOpacity activeOpacity={0.95} style={styles.FeaturedCategory} onPress={() => onCategoryPress(category[index].id, category[index]?.title)}>
        <CustomView style={styles.CategoryImageContainer}>
          <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
        </CustomView>
        <CustomFastText style={styles.IndexStyle}>{index + 1}</CustomFastText>
      </CustomTouchableOpacity>
    </CustomLinearGradient>
  )
}
const CategoryRow: React.FC<{ item; category; index; tab; logEvent }> = ({ item, category, index, tab, logEvent }) => (
  <CustomView key={item.title} style={styles.RowContainer}>
    <CategoryItem tab={tab} category={category} index={index} logEvent={logEvent}/>
    {
      index + 1 < category.length && category[index + 1]
        ? <CategoryItem tab={tab} category={category} index={index + 1} logEvent={logEvent} />
        : <CustomView style={[styles.FeaturedCategory, styles.TransparentFeaturedCategory]} />
    }
  </CustomView>
)

export const PokerTvFeaturedCategory: React.FC<PTVFeaturedCategoryProps> = observer(({
  category = [],
  title,
  configData,
  tab,
  screenName
}) => {
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const list = category.slice(0, (configData.count as number) ?? 2)
  const navigation = useNavigation()

  const onViewAllPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      section: 'Featured Category',
      section_title: title
    })
    navigation.dispatch(StackActions.push('PokerTvCategories', {
      categories: category,
      from: selectedTab,
      title: 'Featured Categories'
    }))
  }
  const logEvent = (name): void => {
    trackEventCleverTap(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: screenName,
      category_name: name
    })
    trackEventCleverTap(TRACK_EVENTS.CATEGORY_CLICKED, store.AuthStore, {
      source: screenName,
      category_name: name
    })
  }
  if (!list.length) return null
  return (
    <CustomView testID={`featured-categories-${tab}`} style={styles.SectionContainer}>
      <CustomView testID={`featured-categories-${tab}-title`} style={styles.TitleContainer}>
        <CustomFastText style={styles.SectionTitle}>{title}</CustomFastText>
      </CustomView>
      <CustomView style={styles.GridContainer}>
        <CustomView style={styles.CategoryContainer}>
          {list.map((item, index) => index % 2 === 0 && (<CategoryRow key={`${item?.id}-${index}`} logEvent={logEvent} tab={tab} item={item} index={index} category={list}/>))}
        </CustomView>
        <CustomTouchableOpacity testID={`featured-categories-${tab}-view-all`} style={styles.ViewAll} onPress={onViewAllPress}>
          <CustomFastText style={styles.ViewAllText}>{translate('pokerTv.viewAll')}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    </CustomView>
  )
})