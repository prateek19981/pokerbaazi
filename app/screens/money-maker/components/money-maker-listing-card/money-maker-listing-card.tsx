import { CustomButton, CustomFastText, CustomShadowedView, CustomView, TinyCarouselReanimated } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { palette } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import React, { useCallback, useMemo } from 'react'
import { MoneyMakerWinnerTile } from '../money-maker-winner-tile'
import { styles } from './money-maker-listing-card.styles'

interface MoneyMakerListingCardProps {
  tournamentName: string
  date: string
  listType: 'CAROUSEL' | 'LIST'
  tournamentId: string
  winnersList: {
    username: string
    amount: string
    rank: number
    image: number
    state: string
    activeAvatar: ACTIVE_AVATAR
    avatarExternalImage: string
    userId: number
    dealDone: boolean
  }[]
}

export const MoneyMakerListingCard: React.FC<MoneyMakerListingCardProps> = observer((props) => {
  const { tournamentName = '', tournamentId, date = '', winnersList, listType } = props

  const navigation = useNavigation()
  const store = useStores()

  const renderWinners = useMemo(
    () => (
      <CustomView>
        {winnersList
          ?.slice(0, 3)
          .map((winner, ix) => (
            <MoneyMakerWinnerTile
              key={ix}
              prizeAmount={winner.amount}
              winnerId={winner.userId}
              winnerName={winner.username}
              rank={winner.rank}
              avatarId={winner.image}
              state={winner.state}
              activeAvatar={winner.activeAvatar}
              avatarExternalImage={winner.avatarExternalImage}
              isDeal={winner.dealDone}
              isCarousel={false}
            />
          ))}
      </CustomView>
    ),
    []
  )

  const renderItem = useCallback(
    ({ item, index }) => (
      <MoneyMakerWinnerTile
        key={index}
        prizeAmount={item.amount}
        winnerId={item.userId}
        winnerName={item.username}
        rank={item.rank}
        state={item.state}
        avatarId={item.image}
        activeAvatar={item.activeAvatar}
        avatarExternalImage={item.avatarExternalImage}
        isDeal={item.dealDone}
        isCarousel={true}
      />
    ),
    []
  )

  const carousalConfig = {
    parallaxScrollingOffset: 24,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 1
  }

  const renderCarousel = useMemo(() => {
    const topWinners = winnersList?.slice(0, 3) || []
    return (
      <TinyCarouselReanimated
        renderItem={renderItem}
        items={topWinners}
        autoplay={false}
        carousalConfig={carousalConfig}
        configMode={'parallax'}
        loop={false}
        height={86}
        carouselStyle={styles.Carousel}
        width={Device.screenWidth - 32}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
        paginationActiveColor={palette.white}
        paginationDotStyle={styles.PaginationDot}
        paginationInactiveColor={palette.white}
        paginationDotActiveScale={1}
        paginationDotInactiveScale={1}
        showPaginationDots={true}
        scrollAnimationDuration={0}
      />
    )
  }, [winnersList])

  return (
    <CustomShadowedView style={styles.Container}>
      <CustomView style={listType === 'LIST' ? styles.TitleContainer : styles.TitleContainerCarousel}>
        <CustomFastText numberOfLines={2} style={styles.TournamentName}>
          {tournamentName}
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={styles.Date}>
          {moment(date).format('Do MMM')}
        </CustomFastText>
      </CustomView>
      {listType === 'LIST' ? renderWinners : renderCarousel}
      <CustomButton
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_FT_CLICKED, store.AuthStore, { tournament_name: tournamentName } )
          navigation.navigate('MoneyMakerWinnersFinalTable', { tournamentId: tournamentId })
        }}
        title={'View Final Table'}
        style={styles.FinalTableButton}
        titleStyle={styles.ButtonTitle}
      />
    </CustomShadowedView>
  )
})
