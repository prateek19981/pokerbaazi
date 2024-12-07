import { Device } from '@baazi-games/rn-utils-device/index'
import {
  CustomImage,
  CustomImageBackground, CustomLinearGradient,
  CustomPressable,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  IconHeader
} from '@components'
import { StoreRef, useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Image, View } from 'react-native'
import { styles } from './trophy-events.styles'
import { ExpoAudioPlayer, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Audio } from 'expo-av'
import { getImage } from '@assets'

interface trophyListType {
  tournamentName: string
  img: string
}

export const TrophyEvents = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(true)
  const isFocused = useIsFocused()

  const soundRef = useRef<null | Audio.Sound>(null)

  const loadBackgroundAudio = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync().catch(() => {}) // Catch errors
      }

      soundRef.current = await ExpoAudioPlayer.loadLocalAudio(require('../trophy-and-cabinets/assets/bg-music.mp3'), true)
      await soundRef.current.setIsLoopingAsync(true)
      await soundRef.current.setVolumeAsync(0.08)
      await soundRef.current.playAsync()
    } catch (error) {
      console.error('Error loading background audio, retrying...', error)

      // Prevent infinite retry loops by limiting retries
      setTimeout(() => {
        if (isFocused) {
          loadBackgroundAudio().catch(() => {})
        }
      }, 1000)
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      loadBackgroundAudio().catch(() => {})
    }
    return () => {
      if (soundRef.current) {
        soundRef.current.stopAsync().catch(() => {}) // Prevent unhandled promise rejection
        soundRef.current.unloadAsync().catch(() => {}) // Prevent unhandled promise rejection
      }
    }
  }, [isFocused])

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    await StoreRef.store?.TrophyCabinetStore.fetchAllTrophies()
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const allTrophies = store.TrophyCabinetStore.allTrophies
  const trophyList: trophyListType[] = allTrophies.marquee
  const featuredList: trophyListType[] = allTrophies.featured

  const onPressTournamentLobby = () => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_VISIT_TOURNAMENT_LOBBY_CLICKED, StoreRef.store?.AuthStore)
    navigation.navigate('HomeTourney', { shouldGoBack: true })
  }

  return (
    <CustomView style={styles.Container}>
      <CustomImageBackground source={getImage('trophy_wooden_header')} style={styles.Header} resizeMode={'cover'}>
        <CustomView style={styles.HeaderContainer}>
          <CustomTouchableOpacity onPress={() => navigation.goBack()} style={styles.BackButtonContainer}>
            <IconHeader icon="ios-arrow-forward" size={24} color={'#CEA072'} style={{ transform: [{ rotate: '180deg' }] }} />
          </CustomTouchableOpacity>
          <CustomView style={styles.HeaderTitleContainer}>
            <CustomView style={styles.HeaderPlate}>
              <CustomImage source={getImage('header_plate')} style={styles.HeaderPlateImage} />
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomImageBackground>
      <CustomImage source={getImage('trophy_events_bg')} resizeMode="cover" style={styles.ScrollViewBackground} />
      {isLoading
        ? (
          <></>
        )
        : (
          <>
            <CustomScrollView showsVerticalScrollIndicator={false} bounces={false}>
              <CustomView>
                <CustomView style={styles.TournamentDescriptionView}>
                  <CustomImage source={getImage('golden_border')} style={styles.GoldenBorder} />
                  <CustomText style={styles.TournamentDescription}>Play and win these tournaments to secure Trophies</CustomText>
                </CustomView>
                <View style={styles.Section}>
                  <CustomView style={styles.SectionHeader}>
                    <CustomImage source={getImage('golden_streak')} style={styles.GoldenStreak} />
                    <CustomText style={styles.SectionTitle}>MARQUEE</CustomText>
                    <CustomImage source={getImage('golden_streak')} style={styles.GoldenStreakRotated} />
                  </CustomView>
                  <View style={styles.BoxContainer}>
                    {trophyList.map((trophy, key) => (
                      <View key={`marquee-box-${trophy?.tournamentName}`} style={styles.Box}>
                        <CustomImage source={getImage('trophy_image_box')} style={styles.BoxImage} />
                        <CustomView style={styles.BoxImageContainer}>
                          <CustomView style={styles.TrophyImageContainer}>
                            <Image source={{ uri: trophy?.img }} style={styles.TrophyImage} />
                          </CustomView>
                          <CustomText style={styles.TournamentName}>{trophy?.tournamentName}</CustomText>
                        </CustomView>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={[styles.SectionFeature, styles.SectionExtendedStyle]}>
                  <CustomView style={styles.SectionHeader}>
                    <CustomImage source={getImage('golden_streak')} style={styles.GoldenStreak} />
                    <CustomText style={styles.SectionTitle}>FEATURED</CustomText>
                    <CustomImage source={getImage('golden_streak')} style={styles.GoldenStreakRotated} />
                  </CustomView>
                  <View style={styles.BoxContainer}>
                    {featuredList.map((trophy, key) => (
                      <View key={`featured-box-${trophy?.tournamentName}`} style={styles.Box}>
                        <CustomImage source={getImage('trophy_image_box')} style={styles.BoxImage} />
                        <CustomView style={styles.BoxImageContainer}>
                          <CustomView style={styles.TrophyImageContainer}>
                            <Image source={{ uri: trophy?.img }} style={styles.TrophyImage} />
                          </CustomView>
                          <CustomText style={styles.TournamentName}>{trophy?.tournamentName}</CustomText>
                        </CustomView>
                      </View>
                    ))}
                  </View>
                </View>
              </CustomView>
            </CustomScrollView>
            <CustomLinearGradient colors={['#0C060300', '#0C0603', '#0C0603']} start={{ x: 1, y: 0 }} end={{ x: 1, y: 1 }} style={styles.BottomOverlay} pointerEvents={'box-none'}>
              <CustomPressable
                style={styles.Button}
                onPress={onPressTournamentLobby}
              >
                <CustomText style={styles.VisitTournamentText}>Visit Tournament Lobby</CustomText>
              </CustomPressable>
            </CustomLinearGradient>
          </>
        )}
    </CustomView>
  )
})
