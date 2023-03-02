import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './home-screen-nps-videos.styles'
import { CustomText, CustomTouchableOpacity, CustomVideo } from '@components'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../../../screens/poker-tables/poker-table-view-new/blocks'

interface HomeHomeScreenNpsVideoProps {}

// To be added later
const VIDEOS = [
  // {
  //   title: 'NPS',
  //   video: require('./nps-short.mp4'),
  // },
  // {
  //   title: 'Winner',
  //   video: require('./nps.mp4'),
  // },
  // {
  //   title: 'Location',
  //   video: require('./nps-short1.mp4'),
  // },
]

export const HomeHomeScreenNpsVideos: React.FunctionComponent<HomeHomeScreenNpsVideoProps> = observer((props) => {
  const [selectedTabVideoIndex, setSelectedTabVideoIndex] = useState(null)
  const tabWidth = VIDEOS.map(() => useSharedValue(0))
  const [videoDuration, setVideoDuration] = useState(0)

  const TabWidthStyle = (index) =>
    useAnimatedStyle(() => {
      return {
        width: `${interpolate(tabWidth[index].value, [0, 1], [0, 100])}%`,
      }
    })

  const animateButtons = async (index, toValue, duration) => {
    await animateTiming(tabWidth[index], toValue, { duration })
  }

  const handleSelectedTabChange = async (index) => {
    setSelectedTabVideoIndex(index)
  }

  const _onPlaybackStatusUpdate = async (playbackStatus) => {
    if (playbackStatus?.didJustFinish) {
      if (selectedTabVideoIndex === VIDEOS.length - 1) {
        setSelectedTabVideoIndex(0)
      } else {
        setSelectedTabVideoIndex(selectedTabVideoIndex + 1)
      }
    }
  }

  const onEndReached = async () => {
    if (selectedTabVideoIndex === VIDEOS.length) {
      setSelectedTabVideoIndex(selectedTabVideoIndex - (VIDEOS.length - 1))
    } else {
      setSelectedTabVideoIndex(selectedTabVideoIndex + 1)
    }
  }

  const onLoad = async (data) => {
    if (selectedTabVideoIndex) {
      await animateButtons(selectedTabVideoIndex - 1, 0, 0)
    } else {
      await animateButtons(VIDEOS.length - 1, 0, 0)
    }
    setVideoDuration(data.durationMillis)
    animateButtons(selectedTabVideoIndex, 1, videoDuration)
  }

  useEffect(() => {
    setSelectedTabVideoIndex(0)

  }, [])

  if (!VIDEOS.length) return null

  return (
    <View style={styles.Container}>
      <View style={styles.Flex}>
        {VIDEOS.map((item, index) => (
          <CustomTouchableOpacity key={item.title + index} style={styles.Tab} onPress={() => handleSelectedTabChange(index)}>
            <Animated.View style={[styles.TabStyle, TabWidthStyle(index)]}></Animated.View>
            <CustomText style={styles.TabTitle}>{item.title}</CustomText>
          </CustomTouchableOpacity>
        ))}
      </View>
      <CustomVideo
        style={styles.Video}
        source={VIDEOS[selectedTabVideoIndex || 0]?.video}
        isLooping={true}
        useNativeControls={false}
        shouldPlay={true}
        onLoad={onLoad}
        onEnd={onEndReached} // Android
        onPlaybackStatusUpdate={(playbackStatus) => _onPlaybackStatusUpdate(playbackStatus)} // IOS
      />
    </View>
  )
})
