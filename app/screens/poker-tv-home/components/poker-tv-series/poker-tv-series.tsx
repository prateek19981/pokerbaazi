import React, { useState } from 'react'
import { ScrollView } from 'react-native'
import { CustomImage, CustomPressable, CustomText, CustomView, VideoComponent, ViewAllCard } from '@components'
import { styles } from './poker-tv-series.styles'
import { PokerTvSectionHeader } from '../poker-tv-section-header/poker-tv-section-header'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { SNACKBAR_STATUS, TITLE_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

interface GenericListProps {
  title: string
  item: {
    videos: any[],
    shorts: any[],
    id: number,
    title: string,
    description: string,
  }
  listType: 'videos'|'shorts'
  titleType: TITLE_TYPE
  sectionId: number,
  sectionTitle: string,
  tab: string
}

type ActiveSeriesList = 'videos' | 'shorts'

const SeriesButtons = [
  {
    id: 'videos',
    label: 'Videos',
    placement: 'left',
  },
  {
    id: 'shorts',
    label: 'Shorts',
    placement: 'right',
  },
]

// const ShortsList = ({ shorts = [], tab }) => {
//   return (
//     <ScrollView style={styles.ListContainer} showsHorizontalScrollIndicator={false} horizontal={true}>
//       {shorts?.map((item, index) => (
//         <VideoComponent
//           key={index}
//           overlay={{ title: item?.title, thumbnail: { uri: item?.thumbnailUrl || PLACEHOLDER_THUMBNAIL } }}
//           type={'shorts-list'}
//           plotlineTestId={''}
//         />
//       ))}
//     </ScrollView>
//   )
// }

const VideosList = ({ videos = [], sectionId = 0, sectionTitle = '', subSeriesId = 0, tab, onViewAllPress }) => {
  const navigation = useNavigation()
  const store = useStores()
  return (
    <ScrollView style={styles.ListContainer} contentContainerStyle={styles.ListContentContainer} showsHorizontalScrollIndicator={false} horizontal={true}>
      {videos?.map((item, index) => {

        const onOverlayPress = () => {
          if (store?.isLobbyConnected) {
            const params = {
              video: item,
              sectionId,
              sectionTitle,
              subSeriesId
            }
            navigation.navigate('PokerTvVideoDetails', params)
          } else {
            store.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: `pokerTv.errorNetworkPlayingVideoRedirect`
            })
          }
        }

        return (
        <VideoComponent
          key={item?.title}
          overlay={{
            title: item?.title,
            thumbnail: { uri: item?.thumbnailUrl },
            duration: item?.videoDuration,
            showProgress: true,
            showPlayIcon: true,
            progress: item?.percentageCompleted || 0,
            onOverlayPress,
          }}
          type={'videos-horizontal-list'}
          plotlineTestId = {`${tab}_${sectionTitle}_${index}`}
        />
        )
      })}
      {
      videos?.length >= 10 ? <ViewAllCard onViewAllPress={onViewAllPress && onViewAllPress} type='videos-horizontal-list'/> : <></>
      }
    </ScrollView>
  )
}

const SeriesList = ({ series = [], collapsedSeriesTitle, sectionTitle = '', isCategory = false, sectionId = 0, tab }) => {
  const navigation = useNavigation()
  const store = useStores()
  const navigateToVideoListing = (index:number, viewAllPressed = false) => {
    return () => {
      const item = series[index]
      const currentSeriesItem = {
        sectionId,
        subSeriesId: item.id,
        title: sectionTitle,
        description: item?.description,
      }

      trackEventCleverTap(viewAllPressed ? TRACK_EVENTS.VIEW_ALL : TRACK_EVENTS.VIDEO_CATEGORY_CLICKED, store.AuthStore, {
        series_name: sectionTitle,
        screen_name: sectionTitle,
        subseries_name: item.title,
      })

      navigation.navigate('PokerTvVideoListing', { ...currentSeriesItem })
    }
  }

  return (
    <>
      <PokerTvSectionHeader titleType={isCategory ? TITLE_TYPE.mainTitle : TITLE_TYPE.subTitle} tab={tab} sectionTitle={sectionTitle} headerTitle={isCategory ? sectionTitle : collapsedSeriesTitle} navigateTo={navigateToVideoListing(0)}/>
      <ScrollView style={styles.ListContainer} contentContainerStyle={styles.ListContentContainer} showsHorizontalScrollIndicator={false} horizontal={true}>
        {series?.map((item, index) => {
          return (
          <VideoComponent
            key={index}
            overlay={{
              title: item?.title,
              thumbnail: { uri: item?.thumbnailUrl },
              numberOfVideos: isCategory ? 0 : item?.type === 'videos' ? item?.videos?.length : item?.shorts?.length,
              onOverlayPress: navigateToVideoListing(index)
            }}
            type = {'sub-series'} // 'shorts-list' if using category like figma. but that is not 1:1
            plotlineTestId={index === 0 ? `${tab}-${sectionTitle}-${index}` : ''}
          />
          )
        })}
        {
          series.length >= 10 ? <ViewAllCard type='sub-series' onViewAllPress={navigateToVideoListing(0)} /> : <></>
        }
      </ScrollView>
    </>
  )
}

const SeriesButton = ({ id, label, placement, selected, onPress }) => {
  return (
    <CustomPressable
      onPress={() => onPress(id)}
      style={[styles.Button, placement === 'left' ? styles.LeftButton : styles.RightButton, selected && styles.ActiveButton]}
    >
      <CustomText style={[styles.ButtonText, selected && styles.ActiveLabel]}>{label}</CustomText>
    </CustomPressable>
  )
}

export const GenericList = (props: GenericListProps) => {
  const {
    title = '',
    item = { videos: [], shorts: [], id: 0, title: '', description: '' },
    listType = 'videos',
    titleType,
    sectionId = 0,
    sectionTitle = '',
    tab = ''
  } = props

  const navigation = useNavigation()
  const store = useStores()

  const navigateToVideoListing = () => {
    const currentSeriesItem = {
      sectionId,
      subSeriesId: item.id,
      title: sectionTitle,
      description: item?.description,
    }

    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      series_name: sectionTitle,
      subseries_name: item.title,
    })

    navigation.navigate('PokerTvVideoListing', { ...currentSeriesItem })
  }

  return (
    listType === 'videos'
      ? <>
        {item?.videos?.length ? <PokerTvSectionHeader showButton = {item?.videos?.length > 1 } tab={tab} sectionTitle={sectionTitle} titleType={titleType} headerTitle={title} navigateTo={navigateToVideoListing} /> : <></>}
        <VideosList tab={tab} videos={item?.videos} sectionId={sectionId} subSeriesId={item.id} sectionTitle={sectionTitle} onViewAllPress={navigateToVideoListing}/>
      </>
      : <>
        {/* {item?.shorts?.length ? <PokerTvSectionHeader tab={tab} sectionTitle={sectionTitle} titleType={titleType} headerTitle={title} /> : <></>} */}
        {/* <ShortsList tab={tab} shorts={item?.shorts} /> */}
      </>
  )
}

export const SeriesHeader = ({ title, imageUrl, activeList, onButtonPress, showButtons = false, tab }) => {
  const seriesHeaderImageSource = imageUrl ? { uri: imageUrl } : images['thumbnail_sample']
  return (
    <CustomView style={styles.SeriesHeader}>
      <CustomView style={styles.TitleContainer}>
        <CustomText testID={`${tab}-${title}`} numberOfLines={1} ellipsizeMode='tail' style={styles.Title}>{title}</CustomText>
        {showButtons && (
          <CustomView style={styles.ButtonsContainer}>
            {SeriesButtons?.map((button) => (
              <SeriesButton
                key={button.id}
                placement={button.placement}
                label={button.label}
                id={button.id}
                selected={button.id === activeList}
                onPress={onButtonPress}
              />
            ))}
          </CustomView>
        )}
      </CustomView>
      {showButtons
        ? <CustomView style={styles.SeriesLogo}>
          <CustomImage resizeMode={'contain'} source={seriesHeaderImageSource} style={styles.SeriesLogo} />
        </CustomView> : <></>
      }
    </CustomView>
  )
}

export const PokerTvSeries = ({ item, tab }) => {
  const [activeList, setActiveList] = useState<ActiveSeriesList>('videos')
  if (!(item.subSeriesType === 'videos' || item.subSeriesType === 'mix')) {
    return <></>
  }

  const handlePress = (item) => {
    setActiveList(item)
  }

  const renderList = (subSeries, seriesItemLength) => {
    const firstVideoIndex = subSeries.findIndex(item => (item.videos.length > 0))
    if (firstVideoIndex !== -1) {
      const genericListItem = subSeries[firstVideoIndex]
      return <GenericList
          titleType={seriesItemLength ? TITLE_TYPE.subTitle : TITLE_TYPE.mainTitle}
          title={genericListItem?.title}
          item={genericListItem}
          listType={activeList}
          sectionId={item.id}
          sectionTitle={item.title}
          tab={tab}
          />
    } else {
      return <></>
    }
  }
  const isFlattened = item?.subSeries.length === 1 || item?.isFlattened
  const seriesData = isFlattened ? item?.subSeries?.slice(1) : item?.subSeries
  const isCategory = !isFlattened

  return (
    <>
      {seriesData?.length && !isCategory ? (
        <>
          <SeriesHeader
            title={item?.title}
            imageUrl={item?.thumbnailUrl}
            activeList={activeList}
            onButtonPress={handlePress}
            tab={tab}
          />
           <CustomView style={styles.Line} />
        </>
      ) : (
        <></>
      )}
        {isFlattened ? renderList(item?.subSeries, seriesData?.length) : <></>}
        {isFlattened && seriesData?.length ? <CustomView style={styles.Gap} /> : <></>}
        {seriesData?.length ? <SeriesList tab={tab} isCategory={isCategory} collapsedSeriesTitle={ item?.subTitle || item?.title} sectionTitle={item?.title} series={seriesData} sectionId={item.id} /> : <></>}
    </>
  )
}
