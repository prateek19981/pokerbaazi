import { useNavigation } from '@react-navigation/native'
import { DATE_FORMAT, Device, formatDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect, useMemo, useState } from 'react'
import {
  CustomFlatList,
  CustomTouchable,
  CustomText,
  CustomView,
  CustomImage,
  CustomImageBackground,
  AnimationType,
  CustomTouchableOpacity
} from '@components'
import { NPSHeader } from '../nps-header'

import { styles } from './nps-new-updates-section.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

interface NpsLinearVideoProps {
  updatesData: {
    seriesId: number
    type: 'series' | 'sub_series'
    count: number
  }
  sectionTitle?: string
  sectionName?: string
}

export const NPSNewUpdatesSection: React.FunctionComponent<NpsLinearVideoProps> = observer(({ updatesData, sectionTitle, sectionName}) => {

  const store = useStores()
  const [npsLinearVideo, setNpsLinearVideo] = useState<any>({})
  const [articles, setArticles] = useState<any>([])
  const navigation = useNavigation()
  const { seriesId: subSeriesId, type: sectionType, count: limit } = updatesData
  const videos = npsLinearVideo && npsLinearVideo.videos ? npsLinearVideo.videos : []
  const [showVideo, setShowVideo] = useState(false)
  const blogLimit = 6
  const handleShowBlogs = () => setShowVideo(false)
  const handleShowVideos = () => setShowVideo(true)

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  const fetchVideoList = async () => {
    try {
      const result = await store.NPSStore.fetchNpsSections(
        subSeriesId,
        sectionType,
        store.AppStateStore.appLanguage,
        store.PokerTvStore?.selectedTab,
        'linear',
        limit
      )
      setNpsLinearVideo(result)
    } catch (error) {
      console.error('Error fetching NPS linear video:', error)
    }
  }
  const fetchBlogsList = async () => {
    try {
      const result = await store.NPSStore.fetchNpsBlogs(blogLimit, 1) || []
      setArticles(result)
    } catch (error) {
      console.error('Error fetching NPS Blogs List:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchVideoList()
    })()
  }, [])

  useEffect(() => {
    (async () => {
      await fetchBlogsList()
    })()
  }, [])

  const formatData = (numRows: number, data: string[] = []) => {
    const numCols = Math.ceil(data?.length / numRows)
    const formattedArray = Array.from({ length: numCols }, (_, colIndex) => data.slice(colIndex * numRows, colIndex * numRows + numRows))
    return formattedArray
  }
  const formattedArticles = formatData(2, articles)

  const renderVideos = ({ item }): React.ReactElement => {

    const onVideoPlay = () => {
      const params = {
        video: item,
        sectionId: npsLinearVideo?.id,
        sectionTitle: npsLinearVideo?.title,
        subSeriesId,
        isFromNps: true
      }
      trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_VIDEO_CLICKED, store.AuthStore, {
        video_name: item?.title,
        video_category: sectionName,
        tabs: 'video'
      })
      navigation.navigate('PokerTvVideoDetails', params)
    }

    return (
      <CustomTouchable
        style={styles.ContentContainer}
        onPress={onVideoPlay}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        activeOpacity={0.6}
      >
        <CustomView style={styles.CardContainer}>
          <CustomImageBackground style={styles.VideoBGImageContainer} source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} >
            <CustomView style={styles.CardTimingDetails}>
              <CustomImage source={images.play_icon} style={styles.BigPlayVideoIcon} />
            </CustomView>
          </CustomImageBackground>
          <CustomView style={styles.VideoDetailsContainer}>
            <CustomText numberOfLines={1} style={styles.VideoTitle}>{item.title}</CustomText>
            <CustomView style={styles.VideoDurationContainer}>
              <CustomText style={styles.VideoDuration}>{item.videoDuration}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomTouchable>
    )
  }

  const renderBlogs = ({ item }): React.ReactElement => (
    <CustomView>
      {item.map((blogItem, index) => (
        <CustomTouchable
          key={index}
          useRn={Device.isIOS}
          animated={Device.isIOS}
          animationType={animationType}
          activeOpacity={0.6}
          style={styles.ItemContainer}
          onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_VIDEO_CLICKED, store.AuthStore, {
              video_name: item?.title,
              video_category: sectionName,
              tabs: 'blogs'
            })
            const params = {
              title: blogItem?.title,
              uri: blogItem?.redirectionLink,
              showHeader: true,
              backgroundColor: colors.palette.black00,
              headerColor: colors.palette.black00
            }
            navigation.navigate('BrowserView', params)
          }}
        >
          <CustomView style={styles.ThumbnailContainer}>
            <CustomImage
              resizeMode='cover'
              source={{ uri: blogItem?.thumbnailUrl }}
              style={styles.ThumbnailStyle}
            />
          </CustomView>
          <CustomView style={styles.TextContainer}>
            <CustomText numberOfLines={2} style={styles.TitleStyle}>{blogItem?.title}</CustomText>
            <CustomView style={styles.DescriptionContainer}>
              <CustomText numberOfLines={1} style={styles.DescriptionStyle}>
                {blogItem?.description}
              </CustomText>
              <CustomText style={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}> Read More</CustomText>
            </CustomView>
            <CustomText numberOfLines={1} style={styles.DateStyle}>
              {formatDate(blogItem?.createdDate, DATE_FORMAT.DD_MMM_H_MM_A)}
            </CustomText>
          </CustomView>
        </CustomTouchable>
      ))}
    </CustomView>
  )

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('NpsNewUpdates', {defaultTab: showVideo ? 'NPSVideos' : 'NPSBlogs', subSeriesId})
  }

  return (
    <CustomView testID={'new-updates'} style={styles.Container}>
      <NPSHeader title={sectionTitle} navigateTo={navigationTo}/>
      <CustomView style={styles.ButtonsContainer}>
        <CustomTouchableOpacity style={showVideo ? styles.ButtonStyle : styles.ButtonStyleFocused} onPress={handleShowBlogs}>
          <CustomText style={styles.ButtonTextStyle}>Blogs</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={showVideo ? styles.ButtonStyleFocused : styles.ButtonStyle} onPress={handleShowVideos}>
          <CustomText style={styles.ButtonTextStyle}>Videos</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
      <CustomView style={styles.OuterContainer}>
        {showVideo ?
          (
            <CustomFlatList
              horizontal
              data={videos}
              renderItem={renderVideos}
              keyExtractor={item => String(item.id)}
              contentContainerStyle={styles.FlatlistContainer}
              showsHorizontalScrollIndicator={false}
            />
          )
          : (
            <CustomFlatList
              horizontal
              data={formattedArticles}
              renderItem={renderBlogs}
              keyExtractor={(_, index) => index.toString()}
              contentContainerStyle={styles.FlatlistContainer}
              showsHorizontalScrollIndicator={false}
            />
          )}
      </CustomView>
    </CustomView>
  )
})
