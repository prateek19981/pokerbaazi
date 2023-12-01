import React, { useEffect, useRef, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomLinearGradient, CustomText, CustomVideo, Icon } from '@components'
import { deeplinkNavigate, FlatList, Device } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './home-screen-nps-video-slider.styles'

const HomeScreenNpsVideoSlider: React.FunctionComponent = observer(() => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0)
  const [playingVideo, setPlayingVideo] = useState(false)
  const [muted, setMuted] = useState(false)
  const store = useStores()
  const navigation = useNavigation()
  const tabTitlesFlatlisRef = useRef<FlatList>(null)
  const { homeScreenFocused, homeScreenNpsVideoSliderPlaying } = store.AppStateStore

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { homeLobbyConfig } = store.AppStaticConfigStore.specialSeriesConfig

  // return if there is not nps video slider data
  if (!homeLobbyConfig || !homeLobbyConfig.npsVideoSlider) {
    return <React.Fragment />
  }

  const { list, title } = homeLobbyConfig.npsVideoSlider
  const currentTab = list?.[selectedTabIndex]

  const onLayout = ({ nativeEvent }) => {
    store.AppStateStore.setHomeScreenNpsVideoSliderLayout(nativeEvent.layout)
  }

  const handleTabPress = (index: number) => {
    if (selectedTabIndex !== index) {
      setSelectedTabIndex(index)
      setPlayingVideo(true)
    }
  }

  const renderTabTitle = ({ item, index }) => {
    const tabPlaying = selectedTabIndex === index

    return (
      <TouchableOpacity
        key={item.title}
        onPress={() => handleTabPress(index)}
        style={[styles.TabTitleContainer, tabPlaying && styles.TabTitleContainerActive]}
      >
        <CustomText style={[styles.TabTitle, tabPlaying && styles.TabTitleActive]}>{item.name}</CustomText>
      </TouchableOpacity>
    )
  }

  const handleTabActionPress = () => {
    setPlayingVideo(false)
    deeplinkNavigate(navigation, currentTab, store)
  }

  const handleVideoPlaybackUpdate = (videoEvent: any) => {
    const currentTime = Device.isAndroid ? videoEvent.currentTime : videoEvent.positionMillis / 1000
    const duration = Device.isAndroid ? videoEvent.seekableDuration : videoEvent.durationMillis / 1000

    if (isNaN(currentTime) || isNaN(duration)) {
      return // time can be NaN in iOS after previous video didJustFinish
    }

    // if video is finished
    if ((Device.isAndroid && duration - currentTime < 0.01) || videoEvent.didJustFinish) {
      const tab = selectedTabIndex === list.length - 1 ? 0 : selectedTabIndex + 1
      setSelectedTabIndex(tab)
    }
  }

  const handleMutePress = () => {
    setMuted(!muted)
  }

  const onScrollToIndexFailed = (error: { averageItemLength: number; index: number }) => {
    tabTitlesFlatlisRef.current?.scrollToOffset({ offset: error.averageItemLength * error.index, animated: true })
    setTimeout(() => {
      if (list.length && tabTitlesFlatlisRef.current) {
        tabTitlesFlatlisRef.current.scrollToIndex({ index: error.index, animated: true })
      }
    }, 100)
  }

  useEffect(() => {
    tabTitlesFlatlisRef.current?.scrollToIndex({ index: selectedTabIndex, animated: true })
  }, [selectedTabIndex])

  // handle home screen scroll video play/pause
  useEffect(() => {
    setPlayingVideo(homeScreenNpsVideoSliderPlaying)
  }, [homeScreenNpsVideoSliderPlaying])

  return (
    <View style={styles.Container} onLayout={onLayout}>
      {homeScreenFocused ? (
        <>
          <View style={styles.TitleContainer}>
            <View style={styles.Line} />
            <CustomText style={styles.Title}>{title}</CustomText>
            <View style={styles.Line} />
          </View>

          <View style={styles.TabContainer}>
            <View style={styles.FlatlistContainer}>
              <FlatList
                ref={tabTitlesFlatlisRef}
                data={list}
                renderItem={renderTabTitle}
                horizontal
                showsHorizontalScrollIndicator={false}
                onScrollToIndexFailed={onScrollToIndexFailed}
              />
            </View>

            <CustomVideo
              key={currentTab.videoUrl}
              style={styles.Video}
              source={{ uri: currentTab.videoUrl }}
              isLooping={false}
              useNativeControls={false}
              isMuted={muted}
              shouldPlay={playingVideo}
              onPlaybackStatusUpdate={handleVideoPlaybackUpdate}
              name="Home NPS Video Slider"
            />
            <TouchableOpacity style={styles.IconMute} onPress={handleMutePress}>
              <Icon name={muted ? 'sound-off' : 'sound-on'} size={16} color={colors.palette.white} />
            </TouchableOpacity>
          </View>
          <CustomLinearGradient colors={[colors.palette.black170, colors.palette.black1]} style={styles.Footer}>
            {currentTab.description && (
              <CustomText numberOfLines={2} style={styles.Description}>
                {currentTab.description}
              </CustomText>
            )}
            {currentTab.buttonText && (
              <CustomButton
                onPress={handleTabActionPress}
                title={currentTab.buttonText}
                type="solid"
                style={styles.FooterAction}
                titleStyle={styles.FooterActionTitle}
              />
            )}
          </CustomLinearGradient>
        </>
      ) : (
        <React.Fragment />
      )}
    </View>
  )
})

export default HomeScreenNpsVideoSlider
