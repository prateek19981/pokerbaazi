/* eslint-disable multiline-ternary */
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
import { styles } from './wpt-winners.style'
import { WPTWinnersCarousel } from './components/wpt-winners-carousel/wpt-winners-carousel'
import { WPTErrorScreen } from './components/wpt-error-screen/wpt-error-screen'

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

export const WPTWinners = observer(() => {
  const navigation = useNavigation()
  const [winners, setWinners] = useState<Array<Winner>>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isFirstItem, setIsFirstItem] = useState<boolean>(false)
  const [isLastItemVisible, setIsLastItemVisible] = useState<boolean>(false)

  const [currentTournamentName, setCurrentTournamentName] = useState<string>(winners[0]?.tournamentName || '')
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false)

  const store = useStores()

  const onPressViewAllEvent = (): void => {
    trackEventCleverTap(TRACK_EVENTS.WPT_VIEW_ALL_EVENTS_CLICKED, store.AuthStore)
    navigation.navigate('WPTWinnersAllEvents')
  }

  const Tournament_type = 'wpt'

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    const data = await store.TournamentWinnersStore.fetchTournamentMarqueeWinners(Tournament_type)
    if (data) {
      const updatedWinners = [...data.winners, { id: '-1', tournamentName: 'ALL EVENTS 2024' }]
      setWinners(updatedWinners)
      setCurrentTournamentName(updatedWinners[0]?.tournamentName || '') // Update currentTournamentName
    }
    setIsLoading(false)
  }

  useEffect(() => {
    store.TournamentWinnersStore.showWPTTournamentWinnersModal && store.TournamentWinnersStore.setWPTModalVisibility(false)
    fetchData()
    return (): void => setWinners([])
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const winnerHeaderImage = 'image_winner_header'

  return (
    <CustomView style={styles.ScreenContainer}>
      <CustomView style={styles.Logo}>
        <CustomImage resizeMode={'stretch'} style={styles.HeaderImage} source={images.image_wpt_winner_top} />
      </CustomView>
      <ScreenHeader showBackButton={!isShareModalOpen} containerStyle={styles.ScreenHeader} />
      <CustomView style={styles.ContentContainerBackground}>
        <CustomImageBackground style={styles.Background} resizeMode={'cover'} source={images.image_wpt_winner_bottom}>
          {isLoading ? (
            <LoadProgress absoluteCenter={true} />
          ) : winners?.length !== 0 ? (
            <>
              <CustomView style={styles.HeaderContainer}>
                <CustomView style={styles.HeaderWinner}>
                  <CustomImage resizeMode={'contain'} style={styles.HeaderImage} source={images[winnerHeaderImage]} />
                </CustomView>
                <CustomView style={styles.TitleContainer}>
                  <CustomImage style={styles.Arrow} source={images.image_gradient_arrow} />
                  <CustomFastText style={styles.Title}>{currentTournamentName}</CustomFastText>
                  <CustomImage style={[styles.Arrow, styles.Rotate]} source={images.image_gradient_arrow} />
                </CustomView>
              </CustomView>
              <WPTWinnersCarousel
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
            <WPTErrorScreen onPressRetry={onPressRetryButton} />
          )}
        </CustomImageBackground>
      </CustomView>
    </CustomView>
  )
})
