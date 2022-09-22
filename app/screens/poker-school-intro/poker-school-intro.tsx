import React, { useEffect, useRef, useState } from 'react'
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

  const appConfigStore = stores.AppConfigStore
  const { pokerSchoolIntroConfigData = {} } = appConfigStore
  const { videoParams: videoList = [] } = pokerSchoolIntroConfigData

  const [loading, setLoading] = useState(false)

  const getAppConfigData = async () => {
    setLoading(true)
    await appConfigStore.fetAppRemotePokerSchoolConfig()
    setLoading(false)
  }

  useEffect(() => {
    getAppConfigData()
  }, [])

  const handleDownloadPress = useRef(() => {
    Linking.openURL(config.POKER_SCHOOL_DOWNLOAD_LINK)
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
          <View style={styles.DescriptionContainer}>
            <CustomText style={styles.MainDescriptionText}>{pokerSchoolIntroConfigData?.description}</CustomText>
          </View>
          <View style={styles.VideoListContainer}>
            {videoList.map((item, index) => (
              <View key={`${item.link}-poker-school-videos-${index}`} style={styles.VideoContainer}>
                <VideoContainer link={item?.link} title={item?.title} description={item?.description} />
              </View>
            ))}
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
