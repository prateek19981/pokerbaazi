import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomView,
  Icon,
  LoadProgress,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Device, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useMemo, useState } from 'react'
import { styles } from './winners.style'
import { WinnersCarousel } from './components/winners-carousel/winners-carousel'
import { WinnersErrorScreen } from './components/winners-error-screen/winners-error-screen'
import {winnersConfig } from './Config/winners-config'
import { TRACK_EVENTS } from './Events/events'

export interface Winner {
  amount: number
  avatarImage: number
  city: string
  name: string
  profileImage: string
  state: string
  tournamentId: number
  tournamentName: string
  userId: string
  username: string
}

export const Winners = observer(() => {
  const {
    WinnerScreen,
    WinnerScreen: {
      header,
      viewAll,
      topSection,
      tournamentType,
      tournamentName,
      topSection: {
        logo
      }
    }
  } = winnersConfig

  const navigation = useNavigation()
  const [winners, setWinners] = useState<Winner[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [currentTournamentName, setCurrentTournamentName] = useState<string>('')
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false)
  const store = useStores()
  const statsData = store.AppStaticConfigStore?.winnersModuleConfig?.statsData || []

  const onPressViewAllEvent = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL_EVENTS_CLICKED, store.AuthStore)
    navigation.navigate('WinnersAllEvents')
  }

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    try {
      const data = await store.TournamentWinnersStore.fetchTournamentMarqueeWinners(tournamentType)
      if (data) {
        const updatedWinners = [...statsData, ...data.winners, { id: 'all-events-card', tournamentName: tournamentName }]
        setWinners(updatedWinners)
        setCurrentTournamentName(updatedWinners[0]?.tournamentName || '')
      }
    } catch (error) {
      console.error('Error fetching tournament winners:', error)
      setWinners([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (store.TournamentWinnersStore.showConfigTournamentWinnersModal) {
      store.TournamentWinnersStore.setWPTModalVisibility(false)
    }
    fetchData()
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const winnerHeaderImage = useMemo(() => {
    if (activeIndex == winners.length - 1){
      return topSection.titleImages.summaryImage
    }
    else if (activeIndex == statsData?.length){
      return topSection.titleImages.championImage
    }
    else if (activeIndex < statsData?.length){
      return topSection.titleImages.prizeImage
    }
    else {
      return topSection.titleImages.medallistImage
    }
  }, [activeIndex, winners, topSection])

  return (
    <CustomView style={styles.ScreenContainer}>
      <CustomImageBackground style={styles.Background} resizeMode="stretch" source={{ uri: WinnerScreen.screenBackgroundImage }}>
        <CustomView>
          <ScreenHeader title={header.title} showBackButton={!isShareModalOpen} containerStyle={styles.ScreenHeader} />
        </CustomView>
        {isLoading
          ? (
            <LoadProgress absoluteCenter />
          )
          : (
            <CustomView style={styles.Container}>
              <CustomView style={[styles.LogoContainer, logo.logoStyles]}>
                <CustomImage resizeMode='cover' source={{ uri: logo.logoImage }} style={styles.FlexFill} />
              </CustomView>
              {winners.length > 0
                ? (
                  <CustomView style={styles.TopContainer}>
                    <CustomView style={styles.CenterAlign}>
                      <CustomView style={styles.HeaderWinner}>
                        <CustomImage resizeMode={Device.OS == 'android' ? 'center' : 'contain'} style={styles.HeaderImage} source={{ uri: winnerHeaderImage }} />
                      </CustomView>
                      <CustomView style={styles.TitleContainer}>
                        <CustomImage style={styles.Arrow} source={{ uri: topSection.arrowImage }} />
                        <CustomFastText style={styles.Title}>{currentTournamentName}</CustomFastText>
                        <CustomImage style={[styles.Arrow, styles.Rotate]} source={{ uri: topSection.arrowImage }} />
                      </CustomView>
                    </CustomView>
                    <WinnersCarousel
                      setCurrentTournamentName={setCurrentTournamentName}
                      activeIndex={activeIndex}
                      setActiveIndex={setActiveIndex}
                      setIsShareModalOpen={setIsShareModalOpen}
                      hideButtons={isShareModalOpen}
                      winners={winners}
                      storeData={store}
                    />
                    {activeIndex < winners.length - 1 && !isShareModalOpen && (
                      <CustomPressable onPress={onPressViewAllEvent} style={styles.ViewAll}>
                        <CustomFastText style={[styles.ViewAllText, { color: viewAll.textColor }]}>{viewAll.text}</CustomFastText>
                        <Icon name={viewAll.icon} size={12} color={viewAll.textColor} />
                      </CustomPressable>
                    )}
                  </CustomView>
                )
                : (
                  <WinnersErrorScreen onPressRetry={onPressRetryButton} />
                )}
            </CustomView>
          )}
      </CustomImageBackground>
    </CustomView>
  )
})
