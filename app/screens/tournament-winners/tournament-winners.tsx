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
import { colors } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { IpmErrorScreen } from './components/ipm-error-screen/ipm-error-screen'
import { WinnersCarousel } from './components/winners-carousel/winners-carousel'

import { styles } from './tournament-winners.styles'

interface Winner {
  amount: number
  avatarImage: string
  city: string
  name: string
  profileImage: string
  state: string
  tournamentId: number
  tournamentName: string
  userId: string
  username: string
}

export const TournamentWinners = observer(() => {
  const navigation = useNavigation()
  const [winners, setWinners] = useState<Array<Winner>>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isFirstItem, setIsFirstItem] = useState(null)
  const [isLastItemVisible, setIsLastItemVisible] = useState<boolean>(false)

  const [currentTournamentName, setCurrentTournamentName] = useState<string>(winners[0]?.tournamentName || '')
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false)

  const store = useStores()

  const onPressViewAllEvent = () => {
    trackEventCleverTap(TRACK_EVENTS.IPM_VIEW_ALL_EVENTS_CLICKED, store.AuthStore)
    navigation.navigate('TournamentWinnersAllEvents')
  }

  const fetchData = async () => {
    setIsLoading(true)
    const data = await store.TournamentWinnersStore.fetchTournamentMarqueeWinners()
    if (data) {
      const updatedWinners = [...data.winners, { id: '-1', tournamentName: 'ALL EVENTS 2024' }]
      setWinners(updatedWinners)
      setCurrentTournamentName(updatedWinners[0]?.tournamentName || '') // Update currentTournamentName
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
    return () => setWinners([])
  }, [])

  const onPressRetryButton = () => {
    fetchData()
  }
  
  const winnerHeaderImage = isFirstItem !== null ? isFirstItem ? 'image_champion_header' : 'image_winner_header' : ''

  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader showBackButton={!isShareModalOpen} containerStyle={{ backgroundColor: colors.transparent }} />
      <CustomView style={styles.Logo}>
        <CustomImage resizeMode={'stretch'} style={styles.HeaderImage} source={images['image_ipm_main_bg_header']} />
      </CustomView>
      <CustomView style={styles.ContentContainerBackground}>
        <CustomImageBackground style={styles.Background} resizeMode={'cover'} source={images['image_ipm_main_bg']}>
          {isLoading ? (
            <LoadProgress absoluteCenter={true} />
          ) : winners?.length !== 0 ? (
            <>
              <CustomView style={styles.HeaderContainer}>
                <CustomView style={isFirstItem ? styles.HeaderChampion : styles.HeaderWinner}>
                  <CustomImage
                    resizeMode={'contain'}
                    style={styles.HeaderImage}
                    source={images[winnerHeaderImage]}
                  />
                </CustomView>
                <CustomView style={styles.TitleContainer}>
                  <CustomImage style={styles.Arrow} source={images.image_gradient_arrow} />
                  <CustomFastText style={styles.Title}>{currentTournamentName}</CustomFastText>
                  <CustomImage style={[styles.Arrow, styles.Rotate]} source={images.image_gradient_arrow} />
                </CustomView>
              </CustomView>
              <WinnersCarousel
                setCurrentTournamentName={setCurrentTournamentName}
                setIsLastItemVisible={setIsLastItemVisible}
                setIsFirstItem={setIsFirstItem}
                setIsShareModalOpen={setIsShareModalOpen}
                hideButtons={isShareModalOpen}
                winners={winners}
                storeData={store}
              />
              {!isLastItemVisible && !isShareModalOpen && (
                <CustomPressable onPress={onPressViewAllEvent} style={styles.ViewAll}>
                  <CustomFastText style={styles.ViewAllText}>View All Events</CustomFastText>
                  <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
                </CustomPressable>
              )}
            </>
          ) : (
            <IpmErrorScreen onPressRetry={onPressRetryButton} />
          )}
        </CustomImageBackground>
      </CustomView>
    </CustomView>
  )
})
