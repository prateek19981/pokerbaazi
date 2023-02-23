import { View, ScrollView } from 'react-native'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomVideo, Icon, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useRef, useState } from 'react'
import { styles } from './nps-home-screen.styles'
import { Device, images } from '@utils'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'
import { translate } from '@translate'
import TnC from './assets/TnC.svg'

interface NpsHomeScreenProps {
  route?: any
}

const VIDEO = require('./assets/nps.mp4')
const SHORT_VIDEO = require('./assets/nps-short.mp4')

export const NpsHomeScreen: FunctionComponent<NpsHomeScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const [video, setVideo] = useState(VIDEO)
  const [videoCompleted, setVideoCompleted] = useState(false)

  const onBackButtonPress = useRef(() => {
    navigation.goBack()
  }).current

  const navigateToSchedule = useRef(() => {
    navigation.navigate('NpsSchedule')
  }).current

  const navigateToLeaderboard = useRef(() => {
    navigation.navigate('NpsLeaderboard')
  }).current

  const navigateToTnC = useRef(() => {
    navigation.navigate('NpsTermsAndConditions')
  }).current

  const _onPlaybackStatusUpdate = (playbackStatus) => {
    if (playbackStatus?.didJustFinish && !videoCompleted) {
      setVideo(SHORT_VIDEO)
      setVideoCompleted(true)
    }
  }

  const onEndReached = () => {
    if (!videoCompleted) {
      setVideo(SHORT_VIDEO)
      setVideoCompleted(true)
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <ScrollView
        style={styles.ScrollViewContainer}
        contentContainerStyle={styles.ContentContainerStyle}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.VideoContainer}>
          <CustomVideo
            style={styles.Video}
            source={props.route?.params?.playShortVideo ? require('./assets/nps-short.mp4') : video}
            isLooping={true}
            useNativeControls={false}
            shouldPlay={true}
            onEnd={onEndReached} // Android
            onPlaybackStatusUpdate={(playbackStatus) => _onPlaybackStatusUpdate(playbackStatus)} // IOS
          />
        </View>
        <View style={styles.ButtonsContainer}>
          <CustomTouchableOpacity style={styles.LeftCTAButtonContainer} activeOpacity={0.6} onPress={navigateToSchedule}>
            <CustomImage style={styles.LeftCTAButton} source={images['image_schedule_button']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.RightCTAButtonContainer} activeOpacity={0.6} onPress={navigateToLeaderboard}>
            <CustomImage style={styles.RightCTAButton} source={images['image_leaderboard_button']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </View>
        <CustomImage style={styles.BannerStyle1} source={images['image_nps_banner_1']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle2} source={images['image_nps_banner_2']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle3} source={images['image_nps_banner_3']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle4} source={images['image_nps_banner_4']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle5} source={images['image_nps_banner_5']} resizeMode={'contain'} />

        <CustomTouchableOpacity activeOpacity={0.7} onPress={navigateToTnC}>
          <LinearGradient colors={[colors.palette.gray34, colors.palette.black00]} style={styles.TnCContainer}>
            <View style={styles.Flex}>
              <TnC width={20} height={20} />
              <CustomText style={styles.TnCTitle}>{translate('nps.TnCTitle')}</CustomText>
            </View>
            <View style={styles.Flex}>
              <CustomText style={styles.ReadMoreText}>{translate('nps.read')}</CustomText>
              <Icon name={'arrow-up'} color={colors.palette.yellowE31} size={15} style={styles.ArrowRight} />
            </View>
          </LinearGradient>
        </CustomTouchableOpacity>
      </ScrollView>
    </View>
  )
})
