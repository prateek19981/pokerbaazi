import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, LoadProgress } from '@components'
import React, { useCallback, useRef, useState } from 'react'
import { styles } from './nps-new-updates-blogs.styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { RefreshControl, SectionList } from 'react-native'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { HEADER_HEIGHT } from '@constants'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { NpsStoriesListEmptyComponent } from '../../../nps-stories-list/components/nps-stories-list-empty-component'

export const NPSNewUpdatesBlogList = () => {
  const navigation = useNavigation()
  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [articles, setArticles] = useState<any>({})
  const limit = 100
  const offset = 1

  const groupArticlesByDate = (data) => {
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().split('T')[0]

    const grouped = {}

    data.forEach((article) => {
      const articleDate = new Date(article.createdDate.replace(' ', 'T')).toISOString().split('T')[0]

      let sectionTitle
      if (articleDate === today) sectionTitle = 'Today'
      else if (articleDate === yesterdayStr) sectionTitle = 'Yesterday'
      else sectionTitle = articleDate

      if (!grouped[sectionTitle]) grouped[sectionTitle] = []
      grouped[sectionTitle].push(article)
    })

    return Object.keys(grouped).map((date) => ({
      title: date === 'Today' || date === 'Yesterday' ? date : formatDate(date, DATE_FORMAT.DD_MMM_YYYY),
      data: grouped[date]
    }))
  }

  const renderSectionHeader = ({ section: { title } }) => (
    <CustomView style={styles.SectionHeader}>
      <CustomText style={styles.SectionHeaderText}>{title}</CustomText>
    </CustomView>
  )

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        const response = await store.NPSStore?.fetchNpsBlogs(
          limit,
          offset
        )
        setArticles(groupArticlesByDate(response))
        isInitialDataFetched.current = true
        setLoading(false)
      })()
    }, [])
  )

  const renderItem = ({ item }) => {
    const handleOverlayPress = () => {
      const params = {
        title: item?.title,
        uri: item?.redirectionLink,
        showHeader: true,
        backgroundColor: colors.palette.black00,
        headerColor: colors.palette.black00
      }
      navigation.navigate('BrowserView', params)
    }
    const maxLength = 60
    const description = item?.description || ''
    const trimmedText  = description.length > maxLength ? description.substring(0, maxLength) + '...' : description + '...'
    return (
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={handleOverlayPress}>
        <CustomView style={styles.ThumbnailContainer}>
          <CustomImage resizeMode='cover' source={{ uri: item?.thumbnailUrl }} style= {styles.ThumbnailStyle} />
        </CustomView>
        <CustomView style={styles.TextContainer}>
          <CustomView style={styles.TitleContainer}>
            <CustomText numberOfLines={2} style={styles.TitleStyle}>{item?.title}</CustomText>
          </CustomView>
          <CustomView style={styles.DescriptionContainer}>
            <CustomText numberOfLines={2} style={styles.DescriptionStyle}>
              {trimmedText}
              <CustomText style={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}> Read More</CustomText>
            </CustomText>
          </CustomView>
          <CustomText numberOfLines={1} style={styles.DateStyle}>{formatDate(item?.createdDate, DATE_FORMAT.DD_MMM_H_MM_A)}</CustomText>
        </CustomView>
      </CustomTouchableOpacity>
    )
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await store.NPSStore?.fetchNpsBlogs(
      limit,
      offset
    )
    setRefreshing(false)
  }).current

  return (
    <CustomView style={styles.Container}>
      {isLoading
        ? (
          <LoadProgress />
        )
        : (
          <SectionList
            sections={articles}
            renderItem={renderItem}
            keyExtractor={item => String(item.articleId)}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.ListContentContainer}
            style={styles.VideoList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <NpsStoriesListEmptyComponent
                lottieSource={images.image_poker_tv_no_content}
                errorInfo={translate('pokerTv.noContentAvailable')}
              />
            }
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
          />
        )}
    </CustomView>
  )
}
