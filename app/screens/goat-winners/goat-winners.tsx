import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomView,
  LoadProgress,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { IpmErrorScreen } from '../tournament-winners/components/ipm-error-screen/ipm-error-screen'
import { GoatCarousel } from './components/goat-carousel'

import { styles } from './goat-winners.styles'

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

const getGoatRankImageSource = (rank: number) => {
  switch (rank) {
    case 1:
      return images.image_goat_rank_one
    case 2:
      return images.image_goat_rank_two
    case 3:
      return images.image_goat_rank_three
    case 4:
      return images.image_goat_rank_four
    case 5:
      return images.image_goat_rank_five
    case 6:
      return images.image_goat_rank_six
    case 7:
      return images.image_goat_rank_seven
    case 8:
      return images.image_goat_rank_eight
    case 9:
      return images.image_goat_rank_summary
    default:
      return ''
  }
}

export const GoatWinners = observer(() => {
  const [winners, setWinners] = useState<Array<Winner>>([])
  const [goatTournamentSummary, setGoatTournamentSummary] = useState(null) // Initialize with useState
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [currentItemIndex, setCurrentItemIndex] = useState<number>(0)
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false)

  const store = useStores()
  const fetchData = async () => {
    setIsLoading(true)
    const data = await store.TournamentWinnersStore.fetchGoatTournamentMarqueeWinners()
    if (data) {
      const updatedWinners = [...data.goatWinners, { id: '-1', tournamentName: 'ALL EVENTS 2024' }]
      setGoatTournamentSummary(data.goatTournamentSummary)
      setWinners(updatedWinners)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
    store.TournamentWinnersStore.setGoatModalVisibility(false)
    return (): void =>  setWinners([])
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const winnerHeaderImage = getGoatRankImageSource(currentItemIndex + 1)

  return (
    <CustomView style={styles.ScreenContainer}>
      <CustomView style={styles.ContentContainerBackground}>
        <CustomImageBackground style={styles.Background} resizeMode={'cover'} source={images.image_goat_bg}>
          {isLoading
            ? (
              <LoadProgress absoluteCenter={true} />
            )
            : winners?.length !== 0
              ? (
                <>
                  <CustomView style={styles.HeaderContainer}>
                    <CustomView style={styles.HeaderWinner}>
                      <CustomImage resizeMode={'contain'} style={styles.HeaderImage} source={winnerHeaderImage} />
                    </CustomView>
                    <CustomView style={styles.TitleContainer}>
                      <CustomImage style={styles.Arrow} source={images.image_gradient_arrow} />
                      <CustomFastText style={styles.Title}>{2024}</CustomFastText>
                      <CustomImage style={[styles.Arrow, styles.Rotate]} source={images.image_gradient_arrow} />
                    </CustomView>
                  </CustomView>
                  <GoatCarousel
                    setIsShareModalOpen={setIsShareModalOpen}
                    hideButtons={isShareModalOpen}
                    winners={winners}
                    summaryCard={goatTournamentSummary}
                    storeData={store}
                    setCurrentItemIndex={setCurrentItemIndex}
                  />
                </>
              )
              : (
                <IpmErrorScreen onPressRetry={onPressRetryButton} />
              )}
        </CustomImageBackground>
        <ScreenHeader showBackButton={!isShareModalOpen} containerStyle={styles.ScreenHeader} />
      </CustomView>
    </CustomView>
  )
})
