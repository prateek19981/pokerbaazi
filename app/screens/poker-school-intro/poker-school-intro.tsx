import React, { Fragment, useEffect, useRef, useState } from 'react'
import { View, ScrollView, TouchableOpacity, Linking } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, LoadProgress, ScreenHeader, HowToPlayTile, CustomText, CustomSafeAreaView, PokerSchoolCourseCard } from '@components'
import { colors } from '@theme'
import { Device, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import { VideoContainer } from './components/video-container'

import { styles } from './poker-school-intro.styles'
import { useNavigation } from '@react-navigation/native'

export const PokerSchoolIntro = observer(() => {
  const stores = useStores()

  const { pokerSchoolIntroConfigData = {} } = stores.AppConfigStore
  const { sections = [] } = pokerSchoolIntroConfigData || {}
  const navigation = useNavigation()

  const [loading, setLoading] = useState(false)

  const getVideoId = (link) => {
    const regExp = /^.*(?:(?:youtu\.be\/|v\/|vi\/|u\/\w\/|embed\/|shorts\/)|(?:(?:watch)?\?v(?:i)?=|&v(?:i)?=))([^#&?]*).*/
    const match = link.match(regExp)
    return match ? match[1] : null
  }

  const getAppConfigData = async () => {
    setLoading(true)
    await stores.AppConfigStore.fetAppRemotePokerSchoolConfig()
    setLoading(false)
  }

  useEffect(() => {
    getAppConfigData()
    trackEventCleverTap(TRACK_EVENTS.POKERSCHOOL_MSITE_CLICKED, stores.AuthStore)
  }, [])

  const handleDownloadPress = useRef(() => {
    Linking.openURL(config.POKERBAAZI_SCHOOL_PLAY_STORE)
  }).current

  const onPress = (video) => {
    trackEventCleverTap(TRACK_EVENTS.POKERSCHOOL_MSITE_VIDEO_CLICKED, stores.AuthStore, {
      videoTitle: video?.title,
      videoLink: video?.link
    })
    navigation.navigate('VideoPlayer', { id: getVideoId(video?.link), goBackRoute: 'PokerSchoolIntro', title: video?.title, description: video?.description })
  }

  return (
      <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>

      <ScreenHeader
        titleColor={colors.palette.white}
        backButtonColor={colors.palette.white}
        title={'Poker School'}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {
        loading ? (
          <LoadProgress />
        ) : (
        <ScrollView style={styles.Container}>
          <View style={styles.VideoListContainer}>
          {
                sections?.length
                  ? <View>
                    <View style={styles.ChapterContainer}>
                      {
                        sections?.map((section, index) =>
                          <Fragment key={`${section.description}-${index}`}>
                          {section.videoParams?.map((video, videoIndex) => {
                            return (
                            <VideoContainer
                            id={getVideoId(video?.link)}
                            title={video?.title}
                            description={video?.description}
                            onPress={() => onPress(video)}
                            key={`${index}-${videoIndex}`}
                            />
                            )
                          })}
                          </Fragment>

                        )
                      }
                    </View>
                  </View>
                  : null
              }
              </View>
          <View style={styles.ImageContainer}>
            <CustomImage resizeMode={'contain'} source={images['poker_school_icon']} style={styles.Image} />
          </View>
          <View style={styles.DownloadContainer}>
            <TouchableOpacity onPress={handleDownloadPress} activeOpacity={0.9} style={styles.DownloadButton}>
              <CustomText style={styles.DownloadText}>DOWNLOAD POKER SCHOOL</CustomText>
            </TouchableOpacity>
            <CustomText style={styles.DownloadSubText}>Available on Android Play Store</CustomText>
          </View>
          <View style={styles.LearnPokerBanner}>
            <HowToPlayTile source={'SCHOOL_APP_INTRO'}/>
          </View>
        </ScrollView>
        )
      }
    </CustomSafeAreaView>
  )
})
