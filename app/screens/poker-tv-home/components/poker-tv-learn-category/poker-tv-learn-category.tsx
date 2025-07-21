import React from 'react'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './poker-tv-learn-category.styles'
import { colors } from '@theme'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'

interface PTVLearnCategoryProps {
  category: any[]
  title: string
  configData: ObjectType
  isFromSeriesGroup?: boolean
  tab: string // for plotline testids
  screenName: string // for clevertap events
}

const CategoryItem = ({ index, category, tab, isFromSeriesGroup, logEvent }) => {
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
      <CustomTouchableOpacity activeOpacity={0.95} style={isFromSeriesGroup ? styles.FeaturedCategoryLearn : styles.FeaturedCategory} onPress={() => onCategoryPress(category[index].id, category[index]?.title)}>
        <CustomView style={isFromSeriesGroup ? styles.CategoryImageContainerLearn : styles.CategoryImageContainer}>
          <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
        </CustomView>
        <CustomFastText style={isFromSeriesGroup ? styles.IndexStyleLearn : styles.IndexStyle}>{index + 1}</CustomFastText>
        <CustomFastText numberOfLines={2} style={isFromSeriesGroup ? styles.TitleTextLearn : styles.TitleText}>{category[index]?.name}</CustomFastText>
      </CustomTouchableOpacity>
    </CustomLinearGradient>
  )
}
const CategoryRow = ({ item, category, index, tab, isFromSeriesGroup, logEvent }) => (
  <CustomView key={item.title} style={styles.RowContainer}>
    <CategoryItem tab={tab} category={category} index={index} isFromSeriesGroup={isFromSeriesGroup} logEvent={logEvent}/>
    {
      index + 1 < category.length && category[index + 1]
        ? <CategoryItem tab={tab} category={category} index={index + 1} isFromSeriesGroup={isFromSeriesGroup} logEvent={logEvent}/>
        : <CustomView style={[ styles.GradientStyle, styles.TransparentFeaturedCategory]} />
    }
  </CustomView>
)

export const PokerTvLearnCategory: React.FC<PTVLearnCategoryProps> = observer((props) => {
  const { category = [], title, configData, tab, isFromSeriesGroup = false, screenName } = props
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const list = category.slice(0, (configData.count as number) ?? 2)
  const navigation = useNavigation()
  const onViewAllPress = (): void => {
    navigation.dispatch(StackActions.push('PokerTvCategories', {
      categories: category,
      from: selectedTab,
      title: 'Explore More'
    }))
  }
  const logEvent = (name): void => {
    trackEventCleverTap(TRACK_EVENTS.CATEGORY_CLICKED, store.AuthStore, {
      source: screenName,
      category_name: name
    })
  }
  return (
    <CustomView testID={`featured-categories-${tab}`} style={styles.SectionContainer}>
      {list.length > 0 && (
        <>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText testID={`featured-categories-${tab}-title`} style={styles.SectionTitle}>{title}</CustomFastText>
          </CustomView>

          <CustomView style={styles.GridContainer}>
            <CustomView style={styles.CategoryContainer}>
              {list.map(
                (item, index) =>
                  index % 2 === 0 && (
                    <CategoryRow key={`${item?.id}-${index}`} tab={tab} item={item} index={index} category={list} isFromSeriesGroup={isFromSeriesGroup} logEvent={logEvent}/>
                  )
              )}
            </CustomView>

            <CustomTouchableOpacity testID={`featured-categories-${tab}-view-all`} style={styles.ViewAll} onPress={onViewAllPress}>
              <CustomFastText style={styles.ViewAllText}>{translate('pokerTv.viewAll')}</CustomFastText>
            </CustomTouchableOpacity>
          </CustomView>
        </>
      )}
    </CustomView>
  )
})
