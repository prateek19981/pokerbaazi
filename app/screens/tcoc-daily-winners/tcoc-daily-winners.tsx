import React, { useCallback, useEffect, useRef, useState } from 'react'
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated'
import {
  CustomText,
  CustomView,
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader
} from '@components'
import { palette } from '@theme'
import { NPSHeaderBackground } from '@components'
import { HEADER_OVERFLOW_HEIGHT, NPS_HEADER_HEIGHT, styles } from './tcoc-daily-winners.styles'
import { Tournament } from './tcoc-daily-winners.props'
import { yesterday } from '@constants'
import { translate } from '@translate'
import {  images } from '@utils'
import { ScrollView } from 'react-native'
import { CustomFilter } from './components'
import { MoneyMakerListingCard } from '../money-maker/components'
import { Api } from '@services'

export const NPSTitle: React.FC< { scrollY: SharedValue<number> }> = (props) => {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(props.scrollY?.value, [0, NPS_HEADER_HEIGHT, HEADER_OVERFLOW_HEIGHT], [0, 1, 1])
  }))
  return (
    <Animated.View style={style}>
      <CustomText style={styles.NPSHeaderTitle}>{translate('nps.npsDailyWinners.header')}</CustomText>
    </Animated.View>
  )
}

export const TcocDailyWinners: React.FC = () => {

  const flatListRef = useRef<Animated.FlatList<any> | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [selectedDate, setSelectedDate] = useState(yesterday)
  const [npsStartDate, setNpsStartDate] = useState(yesterday)
  const [error, setError] = useState(false)

  const scrollY = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler({
    onScroll: (ev) => {
      scrollY.value = ev.contentOffset.y
    }
  })

  const fetchData = async (date: string): Promise<void> => {
    try {
      setIsLoading(true)
      const data = await Api.getTcocTournamentWinners({ tournament_type: 'tcoc', date: date })
      setTournaments(data?.msg?.list)
      setNpsStartDate(data?.msg?.startDate)
      setIsLoading(false)
      setError(false)
    }
    catch (error){
      setError(true)
      console.log('Error in fetch tournamnet winners', error)
    }
  }

  const onPressRetryButton = (): void => {
    fetchData(selectedDate)
  }

  useEffect(() => {
    fetchData(selectedDate)
  }, [selectedDate])

  const renderItem = useCallback(({ item }) => (
    <CustomView style={styles.CardCont}>
      <MoneyMakerListingCard
        date={item.date}
        winnersList={item.winners}
        tournamentName={item.tournamentName}
        tournamentId={item.tournamentId}
        listType={'CAROUSEL'}
        cardContainerStyle={{ backgroundColor: palette.blue12B, borderColor: palette.grey4C }}
      />
    </CustomView>
  ), [selectedDate])

  return (
    <CustomView style={styles.Container}>
      <NPSHeaderBackground image='image_tcoc_daily_tournaments_winner' />
      <ScreenHeader
        title='Daily Tournament Winners'
        titleColor='white'
        containerStyle={styles.ScreenHeaderContainer}
      />
      <CustomView style={styles.FilterWrapper}>
        <ScrollView style={styles.FilterGroupScrollWrapper} horizontal bounces={false} showsHorizontalScrollIndicator={false}>
          <CustomFilter npsStartDate={npsStartDate} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        </ScrollView>
      </CustomView>
      {
        isLoading
          ?
          <CustomView style={styles.Loading}>
            <LoadProgress/>
          </CustomView>
          : !tournaments.length
            ?
            <GenericErrorLottie
              detail={error ? translate('nps.finalTable.noDataTitle') : translate('tcoc.dailyWinnerInfo')}
              info={error ? translate('tcoc.dailyWinnerNoDataInfo') : ''}
              containerStyle={styles.ErrorContainerStyle}
              style={styles.ErrorImage}
              errorDetailStyle={styles.ErrorDetailStyle}
              buttonStyle={styles.ButtonStyle}
              errorInfoStyle={styles.ErrorInfoStyle}
              lottieSource={images.image_ipm_no_internet}
              isLottie={false}
              isImage={true}
              actionText={translate('nps.finalTable.actionText')}
              actionTextStyle={styles.ActionText}
              onPress={onPressRetryButton}
            />
            : <Animated.FlatList
              ref={flatListRef}
              data={tournaments}
              renderItem={renderItem}
              keyExtractor={(item) => String(item?.tournamentId)}
              onScroll={onScroll}
              scrollEventThrottle={16}
              showsVerticalScrollIndicator={false}
              bounces={false}
            />
      }
    </CustomView>
  )
}