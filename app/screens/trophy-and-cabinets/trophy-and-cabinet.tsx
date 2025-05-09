import { getImage } from '@assets'
import { Icon } from '@baazi-games/rn-icomoon'
import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  IconHeader
} from '@components'
import { StoreRef, useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { useIsFocused } from '@react-navigation/native'
import { styles } from '@screens'
import { palette } from '@theme'
import { ExpoAudioPlayer, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Audio } from 'expo-av'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'
import RNVideo from 'react-native-video'
import { hasNonZeroTrophyId } from './trophy-and-cabinet-component/cabinet-utils.ts'
import { MainComponent } from './trophy-and-cabinet-component/main-component'

interface TrophyAndCabinetProps {
  route: {
    params: {
      userId?: number
      userName?: number
    }
  }
}

export const TrophyAndCabinet: React.FC<TrophyAndCabinetProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const { userId = StoreRef?.store?.AuthStore.userId } = route.params
  const store = useStores()
  const { userCabinet } = store.TrophyCabinetStore
  const { arrangedTrophies = [], unArrangedTrophies = [] } = userCabinet
  const { welcomeUrl } = StoreRef?.store?.AppStaticConfigStore.trophyCabinetConfig || {}

  const [isLoading, setIsLoading] = useState(true)
  const [hasPlayedBefore, setHasPlayedBefore] = useState(false)
  const [duration, setDuration] = useState(0)

  const soundRef = useRef<null | Audio.Sound>(null)
  const videoRef = useRef(null)

  const isSelfUser = userId === store.AuthStore.userId

  const initialUnArrangedTrophy = useMemo(() =>
    unArrangedTrophies.filter(el => el.trophyImage).map(({ trophyId, trophyImage, trophyName }) => ({
      id: trophyId,
      itemImage: trophyImage,
      name: trophyName
    })),
  [unArrangedTrophies]
  )

  const arrangedData = useMemo(() =>
    Array.from({ length: 9 }, (_, index) => arrangedTrophies[index]),
  [arrangedTrophies]
  )
  const noData = (unArrangedTrophies.length <= 0 && !hasNonZeroTrophyId(arrangedData))

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    isSelfUser ? await store.TrophyCabinetStore.fetchUserCabinet() : await store.TrophyCabinetStore.fetchOtherUserCabinet(userId)
    !isSelfUser && setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
    trackEventCleverTap(TRACK_EVENTS.TROPHY_PAGE_VISITED, StoreRef.store?.AuthStore, { available_trophy: noData })
    return (): void => setIsLoading(true)
  }, [userId])

  const loadBackgroundAudio = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync()
      }
      const audioSound = await ExpoAudioPlayer.loadLocalAudio(require('./assets/bg-music.mp3'), true)
      soundRef.current = audioSound
      await soundRef.current.setIsLoopingAsync(true)
      await soundRef.current.setVolumeAsync(0.08)
      await soundRef.current.playAsync()
    } catch (error) {
      console.error('Error loading background audio, retrying...', error)
      setTimeout(loadBackgroundAudio, 1000)
    }
  }, [userId])

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    if (isFocused) {
      if (isSelfUser && duration > 1) {
        const delay = Math.max((duration - 1) * 1000, 0)

        if (!hasPlayedBefore) {
          timeoutId = setTimeout(() => {
            loadBackgroundAudio()
            setHasPlayedBefore(true)
          }, delay)
        } else {
          loadBackgroundAudio()
        }
      }

      if (!isSelfUser) {
        loadBackgroundAudio()
      }
    }

    return (): void => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
      if (soundRef.current) {
        soundRef.current.stopAsync()
        soundRef.current.unloadAsync()
      }
    }
  }, [isFocused, userId, duration, isSelfUser])

  const onLoadVideo = (meta): void => {
    setDuration(meta.duration)
  }

  const onPressEvents = (): void => {
    navigation.navigate('TrophyEvents')
  }

  const TrophyLoader = () =>  <CustomView style={styles.LoaderContainer}><ActivityIndicator
    style={styles.ActivityIndicator}
    animating={true}
    color={palette.white}
    size="large"
  />
  <CustomText style={styles.LoaderText}>Loading Cabinet</CustomText>
  </CustomView>

  return (
    <CustomView style={styles.Container}>
      { isLoading
        ? (
          isSelfUser
            ? <RNVideo
              ref={videoRef}
              shutterColor={palette.yellow7B}
              source={{ uri: welcomeUrl }}
              style={styles.VideoContainer}
              paused={false}
              playInBackground={true}
              muted={false}
              resizeMode={'cover'}
              repeat={false}
              onEnd={() => setIsLoading(false)}
              onLoad={onLoadVideo}
              onError={() => navigation.goBack()}
              disableFocus={true}
            />
            : <TrophyLoader/>
        )
        : (
          <CustomView style={styles.MainContainer}>
            <CustomImageBackground source={getImage('trophy_wooden_header')} style={styles.Header} resizeMode='cover'>
              <CustomView style={styles.HeaderContainer}>
                <CustomTouchableOpacity onPress={navigation.goBack} style={styles.BackButtonContainer}>
                  <IconHeader icon='ios-arrow-forward' size={24} color={palette.yellow072} style={{ transform: [{ rotate: '180deg' }] }} />
                </CustomTouchableOpacity>
                <CustomView style={styles.CenterContainer}>
                  <CustomImage
                    source={getImage(isSelfUser ? 'trophy_my_cabinet_header' : 'trophy_other_cabinet_header')}
                    style={styles.HeaderHeading}
                  />
                </CustomView>
                {noData
                  ? (
                    <CustomView style={styles.GradientBoxBlank} />
                  )
                  : (
                    <CustomLinearGradient
                      colors={[palette.brown331, palette.brown231]}
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                      style={styles.GradientBox}
                    >
                      <CustomTouchableOpacity style={styles.InnerBox} onPress={onPressEvents}>
                        <CustomText style={styles.Event}>Events</CustomText>
                        <Icon name={'more-arrow'} size={9} color={palette.yellow072} />
                      </CustomTouchableOpacity>
                    </CustomLinearGradient>
                  )}
              </CustomView>
            </CustomImageBackground>
            <MainComponent
              unArrangedData={initialUnArrangedTrophy}
              arrangedData={arrangedData}
              isUserCabinet={isSelfUser}
              blankCabinet={noData}
            />
          </CustomView>
        )
      }</CustomView>
  )
})
