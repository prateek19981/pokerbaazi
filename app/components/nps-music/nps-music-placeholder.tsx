import React, { FunctionComponent, useCallback, useMemo, useRef } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { Easing, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { Device, images, Storage } from '@utils'
import { observer } from 'mobx-react-lite'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { CustomImage } from '../custom-image/custom-image'
import { styles } from './nps-music.style'
import { BlurView } from 'expo-blur'
import { useNpsTabBarHeight } from '../tabbar-height'
import { config } from '@config'

interface NpsMusicPlaceholderProps {
  placeholderType?: "nps" | 'home'
}

export const NpsMusicPlaceholder: FunctionComponent<NpsMusicPlaceholderProps> = observer((props) => {

  const { placeholderType = 'home' } = props
  const isHome = placeholderType === 'home'
  const store = useStores()
  const tabBarInfo = useNpsTabBarHeight()
  const isPlaying = store.PokerSpecialSeriesStore.isPlaying
  const playerInfo = store.PokerSpecialSeriesStore.playerInfo
  const currentRouteName = store.NavigationState.currentRouteName

  const navigation = useNavigation()
  const animatedCircularRef = useRef(null)

  const handleNavigateToNps = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('SpecialSeries')
    })
  }, [])

  const handleProgressCircle = useRef((currentTime, totalPlayerDuration) => {
    animatedCircularRef.current && animatedCircularRef.current.animate((currentTime / totalPlayerDuration) * 100, 1, Easing.quad)
  }).current

  // saving the state of music in AsyncStorage so that can be set the state of music at the app lauch.
  const savePlayerState = async(playerState) => {
    await Storage.saveString(config.NPS_MUSIC_STATE.musicState, playerState.toString(), Device.isRelease)
  }

  const handleControlMusic = (playerState) => {
    savePlayerState(playerState)
    store.PokerSpecialSeriesStore.setPlayAndPause(playerState)
  }

  return useMemo(() => {
    handleProgressCircle(playerInfo.currentTime, playerInfo.playerDuration)
    return (
      <View style={[styles.NpsMusic, isHome ? styles.HomeNpsMusic : { ...styles.SpecialSeriesNpsMusic, bottom: tabBarInfo.tabBarHeight }]}>
        <TouchableOpacity activeOpacity={0.6} onPress={ () => handleControlMusic(!isPlaying)} style={[styles.CircularWrapper, { display: isHome ? 'flex' : 'none' }]}>
          <View style={styles.MusicControlButton}>
            <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicControlIcon} />
          </View>
          <AnimatedCircularProgress
            size={28}
            width={2}
            fill={0}
            rotation={0}
            ref={(ref) => { animatedCircularRef.current = ref }}
            style={styles.AnimatedProgress}
            tintColor={colors.palette.orange}
            backgroundColor={colors.palette.whiteO1}
          />
        </TouchableOpacity>
        <TouchableOpacity hitSlop={styles.HitSlopText} activeOpacity={0.6} onPress={handleNavigateToNps} >
          <Text style={[styles.NpsAnthemText, { display: isHome ? 'flex' : 'none' }]}>NPS Anthem</Text>
        </TouchableOpacity>

        <View style={[styles.SpecialSeriesMusicElement, { display: isHome ? 'none' : 'flex' }]}>
          <BlurView style={styles.BlurView} tint={'dark'} intensity={Device.isAndroid ? 145 : 80} key={currentRouteName}>
            <View style={styles.NpsIconWrapper} >
              <View style={styles.NpsIconView}>
                <CustomImage source={images['image_nps_music_icon']} style={styles.NpsIcon} />
              </View>
              <Text style={styles.NpsAnthemBiggerText}>NPS Anthem</Text>
            </View>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={ () => handleControlMusic(!isPlaying)}>
              <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicBiggerControlIcon} />
            </TouchableOpacity>
          </BlurView>
        </View>
      </View>
    )
  }, [tabBarInfo.tabBarHeight, isPlaying, playerInfo, currentRouteName])
})
