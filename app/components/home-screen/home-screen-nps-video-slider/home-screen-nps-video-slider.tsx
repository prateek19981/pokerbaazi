import React, { useEffect, useRef, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles, progressTextColors } from './home-screen-nps-video-slider.styles'
import { CustomButton, CustomText, CustomVideo } from '@components'
import { deeplinkNavigate, FlatList, Device } from '@utils'
import { useStores } from '@models'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'

const HomeScreenNpsVideoSlider: React.FunctionComponent = observer(() => {

  const [selectedTabIndex, setSelectedTabIndex] = useState(0)
  const [playingVideo, setPlayingVideo] = useState(false)
  const [forceStop, setForceStop] = useState(false)
  const [selectedTabProgress, setSelectedTabProgress] = useState(0)
  const store = useStores()
  const navigation = useNavigation()
  const tabTitlesFlatlisRef = useRef<FlatList>(null)
  const { homeScreenFocused, homeScreenNpsVideoSliderPlaying } = store.AppStateStore

  useEffect(() => {
    tabTitlesFlatlisRef.current?.scrollToIndex({ index: selectedTabIndex, animated: true })
  }, [selectedTabIndex])

  // handle video force play/pause
  useEffect(() => {
    setForceStop(!homeScreenFocused)
  }, [homeScreenFocused])

  // handle home screen scroll video play/pause
  useEffect(() => {
    setPlayingVideo(homeScreenNpsVideoSliderPlaying)
  }, [homeScreenNpsVideoSliderPlaying])

  const { homeLobbyConfig } = store.AppStaticConfigStore.specialSeriesConfig

  // return if there is not nps video slider data
  if (!homeLobbyConfig || !homeLobbyConfig.npsVideoSlider) {
    return <React.Fragment />
  }

  const { list, title } = homeLobbyConfig.npsVideoSlider
  const currentTab = list?.[selectedTabIndex]

  function onLayout({ nativeEvent }) {
    store.AppStateStore.setHomeScreenNpsVideoSliderLayout(nativeEvent.layout)
  }

  function handleTabPress(index: number) {
    if (selectedTabIndex !== index) {
      setSelectedTabProgress(0)
      setSelectedTabIndex(index)
      setPlayingVideo(true)
    }
  }

  function renderTabTitle({ item, index }) {
    const tabPlaying = selectedTabIndex === index
    const textColor = tabPlaying ? progressTextColors[Math.ceil(selectedTabProgress / 10)] : progressTextColors[0]

    return (
      <TouchableOpacity key={item.title} onPress={() => handleTabPress(index)} style={styles.TabTitleContainer}>
        {tabPlaying && <View style={[styles.TabTitleContainerProgress, { width: `${selectedTabProgress}%` }]} />}
        <CustomText style={[styles.TabTitle, { color: textColor }]}>{item.name}</CustomText>
      </TouchableOpacity>
    )
  }

  function handleTabActionPress() {
    setPlayingVideo(false)
    deeplinkNavigate(navigation, currentTab, store)
  }

  function handleVideoPlaybackUpdate(videoEvent: any) {
    const currentTime = Device.isAndroid ? videoEvent.currentTime : videoEvent.positionMillis / 1000
    const duration = Device.isAndroid ? videoEvent.seekableDuration : videoEvent.durationMillis / 1000

    if (isNaN(currentTime) || isNaN(duration)) {
      return // time can be NaN in iOS after previous video didJustFinish
    }

    // if video is finished
    if ((Device.isAndroid && duration - currentTime < 0.01) || videoEvent.didJustFinish) {
      const tab = selectedTabIndex === list.length - 1 ? 0 : selectedTabIndex + 1
      setSelectedTabIndex(tab)
      setSelectedTabProgress(0)
    } else {
      const progress = (currentTime / duration) * 100
      setSelectedTabProgress(progress)
    }
  }

  return (
    <View style={styles.Container} onLayout={onLayout}>
      <View style={styles.TitleContainer}>
        <View style={styles.Line} />
        <CustomText style={styles.Title}>{title}</CustomText>
        <View style={styles.Line} />
      </View>

      <View style={styles.TabContainer}>
        <View style={styles.FlatlistContainer}>
          <FlatList ref={tabTitlesFlatlisRef} data={list} renderItem={renderTabTitle} horizontal showsHorizontalScrollIndicator={false} />
        </View>

        <CustomVideo
          key={currentTab.videoUrl}
          style={styles.Video}
          source={{ uri: currentTab.videoUrl }}
          isLooping={false}
          useNativeControls={false}
          shouldPlay={playingVideo && !forceStop}
          onPlaybackStatusUpdate={handleVideoPlaybackUpdate}
          onProgress={handleVideoPlaybackUpdate}
        />
      </View>
      <LinearGradient colors={[colors.palette.black170, colors.palette.black1]} style={styles.Footer}>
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
      </LinearGradient>
    </View>
  )
})

export default HomeScreenNpsVideoSlider
