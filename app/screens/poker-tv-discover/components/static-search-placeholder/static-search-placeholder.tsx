import React from 'react'

import { CustomFastText, CustomFlatList, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { translate } from '@translate'
import { styles } from './static-search-placeholder.styles'
import { StackActions, useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface StaticSearchPlaceholderProps {
  isLearnTab: boolean
}

const extractPlayers = (sections) => {
  const playersList = sections.find(s => s.id === 'players')
  return playersList?.players || []
}

const extractTags = (sections) => {
  const tagsList = sections.find(s => s.id === 'tags')
  return tagsList?.tags || []
}

const extractCategories = (sections) => {
  const categoryList = sections.find(s => s.id === 'category')
  return categoryList?.categories || []
}

export const StaticSearchPlaceholder: React.FC<StaticSearchPlaceholderProps> = observer((props) => {
  const { isLearnTab } = props
  const categoryTitle = isLearnTab ? translate('pokerTv.categories') : translate('pokerTv.featuredCategories')
  const navigation = useNavigation()
  const store = useStores()
  const { learnSectionsPlaceholder, pokerTvSectionsPlaceholder } = store.PokerTvStore

  const sourceSections = isLearnTab ? learnSectionsPlaceholder : pokerTvSectionsPlaceholder

  const playersList = extractPlayers(sourceSections)
  const categoryList = extractCategories(sourceSections)
  const tagsList = extractTags(sourceSections)

  const logEvent = (topTitle: string|null, query: string|null, isViewAll: boolean): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_SEARCH_SCREEN_CLICKED, store?.AuthStore, {
      section: topTitle,
      section_tabs: query,
      view_all: isViewAll,
      source: isLearnTab ? 'learn' : 'poker_tv'
    })
  }

  const CategoryItem = ({ index, category }) => {

    const onCategoryPress = (id: number, title: string): void => {
      logEvent(translate('pokerTv.featuredCategories') || null, title, false)
      navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
        groupId: id,
        title: title,
        groupType: 'category',
        from: isLearnTab ? 'learn' : 'poker_tv'
      }))
    }
    return (
      <CustomLinearGradient
        colors={[colors.palette.greyBorderE6, colors.palette.pinkF9E, colors.palette.greyBorderE6]}
        style={styles.GradientStyle}
      >
        <CustomTouchableOpacity activeOpacity={0.95} style={isLearnTab ? styles.FeaturedCategoryLearn : styles.FeaturedCategory} onPress={() => onCategoryPress(category[index].id, category[index]?.title)}>
          <CustomView style={isLearnTab ? styles.CategoryImageContainerLearn : styles.CategoryImageContainer}>
            <CustomImage source={{ uri: category[index]?.thumbnailUrl }} resizeMode="contain" style={styles.ThumbnailStyle} />
          </CustomView>
          <CustomFastText style={isLearnTab ? styles.IndexStyleLearn : styles.IndexStyle}>{index + 1}</CustomFastText>
          {isLearnTab && <CustomFastText numberOfLines={2} style={styles.TitleTextLearn}>{category[index]?.name}</CustomFastText> }
        </CustomTouchableOpacity>
      </CustomLinearGradient>
    )
  }
  const CategoryRow = ({ item, category, index }) => (
    <CustomView key={item.title} style={styles.RowContainer}>
      <CategoryItem category={category} index={index} />
      {
        index + 1 < category.length && category[index + 1]
          ? <CategoryItem category={category} index={index + 1} />
          : <CustomView style={[styles.FeaturedCategory, styles.TransparentFeaturedCategory]} />
      }
    </CustomView>
  )

  const onPlaceholderItemPress = (id: number, title: string, groupType: 'category'| 'player' | 'tag', eventTitle?: string ): void => {
    logEvent(eventTitle || null, title, false)
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: id,
      title,
      groupType,
      from: store?.PokerTvStore.selectedTab
    }))
  }

  const onViewAllPress = (): void => {
    logEvent(null, null, true)
    navigation.dispatch(StackActions.push('PokerTvCategories', {
      categories: categoryList,
      from: store?.PokerTvStore.selectedTab,
      title: store?.PokerTvStore.selectedTab === 'learn' ? 'Explore More' : 'Featured Categories'
    }))
  }

  return (
    <>
      {playersList.length > 0 && (
        <>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText style={styles.SectionTitle}>{translate('pokerTv.discoverByPlayers')}</CustomFastText>
          </CustomView>
          <CustomView style={styles.SectionContainer}>
            <CustomFlatList
              data={playersList}
              numColumns={2}
              scrollEnabled={false}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.ContentContainerStyle}
              columnWrapperStyle={styles.ColumnWrapperStyle}
              renderItem={({ item }) => (
                <CustomTouchableOpacity
                  style={styles.ExpandableButtonStyle}
                  onPress={() => onPlaceholderItemPress(item?.id, item?.name, 'player', translate('pokerTv.discoverByPlayers'))}
                >
                  <CustomView style={styles.PlayerIconStyle}>
                    <CustomImage style={styles.PlayerIconImage} source={{ uri: item?.thumbnailUrl }} resizeMode="contain" />
                  </CustomView>
                  <CustomView style={styles.TextContainer}>
                    <CustomFastText numberOfLines={2} style={styles.ButtonTextStyle}>
                      {item?.name}
                    </CustomFastText>
                  </CustomView>
                </CustomTouchableOpacity>
              )}
            />
          </CustomView>
        </>
      )}

      {tagsList.length > 0 && (
        <>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText style={styles.SectionTitle}>{translate('pokerTv.discoverByTags')}</CustomFastText>
          </CustomView>
          <CustomView style={styles.TagSection}>
            {tagsList.map((item, index) => (
              <CustomTouchableOpacity
                key={`${item?.name}-${index}`}
                style={styles.TagButtonStyle}
                onPress={() => onPlaceholderItemPress(item?.id, item?.name, 'tag', translate('pokerTv.discoverByTags'))}
              >
                <CustomView style={styles.TagsTextContainer}>
                  <CustomFastText numberOfLines={1} style={styles.ButtonTextStyle}>
                    {item?.name}
                  </CustomFastText>
                </CustomView>
              </CustomTouchableOpacity>
            ))}
          </CustomView>
        </>
      )}

      {categoryList.length > 0 && (
        <>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText style={styles.SectionTitle}>{categoryTitle}</CustomFastText>
          </CustomView>

          <CustomView style={styles.GridContainer}>
            <CustomView style={styles.CategoryContainer}>
              {categoryList.slice(0, 4).map((item, index) => index % 2 === 0 && (
                <CategoryRow
                  key={`${item?.name}-${index}`}
                  item={item} index={index} category={categoryList}/>))}
            </CustomView>

            {categoryList.length > 4 &&
            <CustomTouchableOpacity style={styles.ViewAll} onPress={onViewAllPress}>
              <CustomFastText style={styles.ViewAllText}>{translate('pokerTv.viewAll')}</CustomFastText>
            </CustomTouchableOpacity>
            }
          </CustomView>
        </>
      )}
    </>
  )
})