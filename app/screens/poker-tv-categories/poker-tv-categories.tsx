import React from 'react'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { ScrollView, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { styles } from './poker-tv-categories.styles'
import { colors } from '@theme'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { POKER_TV_SECTIONS } from '@constants'

interface PokerTvCategoriesProps {
  route: {
    params: {
      categories: any[]
      title: string
      from: POKER_TV_SECTIONS
    }
  }
}

const CategoryItem = ({ index, category, isLearnCategories, logEvent }) => {
  const navigation = useNavigation()
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const onCategoryPress = (id: number, title: string): void => {
    logEvent?.(title)
    navigation.dispatch(StackActions.push( 'PokerTvSeriesGroup', {
      groupId: id,
      title: title,
      groupType: 'category',
      from: selectedTab
    }))
  }

  return (
    <CustomLinearGradient
      colors={[colors.palette.greyBorderE6, colors.palette.pinkF9E, colors.palette.greyBorderE6]}
      style={styles.GradientStyle}
    >
      <CustomTouchableOpacity activeOpacity={0.95} style={!isLearnCategories ? styles.FeaturedCategory : styles.FeaturedCategoryLearnNew} onPress={() => onCategoryPress(category[index].id, category[index]?.title)}>
        {
          !isLearnCategories
            ? (
              <>
                <CustomView style={styles.CategoryImageContainer}>
                  <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
                </CustomView>
                <CustomFastText style={styles.IndexStyle}>{index + 1}</CustomFastText>
              </>
            )
            :  (
              <>
                <CustomView style={styles.CategoryImageContainerLearn}>
                  <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
                </CustomView>
                <CustomFastText style={styles.IndexStyleLearn}>{index + 1}</CustomFastText>
                <CustomFastText numberOfLines={2} style={styles.TitleText}>{category[index]?.name}</CustomFastText>
              </>
            )
        }
      </CustomTouchableOpacity>
    </CustomLinearGradient>
  )
}
const CategoryRow = ({ item, category, index, isLearnCategories, logEvent }) => (
  <CustomView key={item.title} style={styles.RowContainer}>
    <CategoryItem category={category} index={index} isLearnCategories={isLearnCategories} logEvent={logEvent}/>
    {
      index + 1 < category.length && category[index + 1]
        ? <CategoryItem category={category} index={index + 1} isLearnCategories={isLearnCategories} logEvent={logEvent}/>
        : <CustomView style={[styles.FeaturedCategory, styles.TransparentFeaturedCategory]} />
    }
  </CustomView>
)

export const PokerTvCategories: React.FC<PokerTvCategoriesProps> = (props) => {
  const store = useStores()
  const title = props.route.params?.title
  const from = props.route.params?.from
  const isLearnCategories = Boolean(from === 'learn')
  const data = isLearnCategories
    ? store.PokerTvStore.learnFeaturedCategories
    : store.PokerTvStore.pokerTvFeaturedCategories

  const eventSource = isLearnCategories ? 'Learn' : 'PokerTvMain'
  const logEvent = (name): void => {
    trackEventCleverTap(TRACK_EVENTS.CATEGORY_CLICKED, store.AuthStore, {
      source: eventSource,
      category_name: name
    })
  }
  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader
        title={title}
        containerStyle={styles.HeaderContainer}
      />
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        style={styles.ScrollContainer}
        contentContainerStyle ={styles.ContentContainer}
      >
        {data.map((item, index) => index % 2 === 0 && (<CategoryRow key={`${item?.id}-${index}`} logEvent={logEvent} item={item} index={index} category={data} isLearnCategories={isLearnCategories} />))}
      </ScrollView>
    </CustomView>
  )
}
