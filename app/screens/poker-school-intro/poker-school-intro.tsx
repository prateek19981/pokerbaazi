import React, { Fragment, useEffect, useRef, useState } from 'react'
import { View, ScrollView, TouchableOpacity, Linking } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, LoadProgress, ScreenHeader, HowToPlayTile, CustomText } from '@components'
import { colors } from '@theme'
import { Device, images } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import { VideoContainer } from './components/video-container'

import { styles } from './poker-school-intro.styles'

export const PokerSchoolIntro = observer(() => {
  const stores = useStores()

  const { pokerSchoolIntroConfigData = {} } = stores.AppConfigStore
  const { sections = [] } = pokerSchoolIntroConfigData || {}

  const [loading, setLoading] = useState(false)

  const getAppConfigData = async () => {
    setLoading(true)
    await stores.AppConfigStore.fetAppRemotePokerSchoolConfig()
    setLoading(false)
  }

  useEffect(() => {
    getAppConfigData()
  }, [])

  const handleDownloadPress = useRef(() => {
    Linking.openURL(config.POKERBAAZI_SCHOOL_PLAY_STORE)
  }).current

  return (
    <CustomImageBackground
      source={images['poker_school_intro_bg']}
      edges={Device.isIOS ? ['bottom'] : []}
      style={styles.ImageBackgroundContainer}
    >
      <ScreenHeader title={'Poker School'} backgroundColor={colors.palette.white} />
      {
        loading ? (
          <LoadProgress />
        ) : (
        <ScrollView style={styles.Container}>
          <View style={styles.VideoListContainer}>
            {
              sections?.map((section, index) =>
                <Fragment key={`${section.description}-${index}`}>
                  <CustomText style={styles.MainDescriptionText}>{section.description}</CustomText>
                  {
                    section.videoParams?.map(video => (
                      <View key={`${video.link}-poker-school-videos-${video}`} style={styles.VideoContainer}>
                        <VideoContainer link={video?.link} title={video?.title} description={video?.description} />
                      </View>
                    ))
                  }
                </Fragment>
              )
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
            <HowToPlayTile />
          </View>
        </ScrollView>
        )
      }
    </CustomImageBackground>
  )
})
