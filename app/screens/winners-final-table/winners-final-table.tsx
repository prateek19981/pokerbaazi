import { CustomFastText, CustomFlatList, CustomImage, CustomImageBackground, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import {  DATE_FORMAT, formatDate, TOURNAMENT_NAME_MAPPING_BY_TOURNEY_ID, TOURNAMENT_SHORT_NAME_MAPPING_BY_TOURNEY_NAME } from '@utils'
import React, { useEffect, useState } from 'react'
import { styles } from './winners-final-table.styles'
import { WinnersErrorScreen } from '../winners/components/winners-error-screen/winners-error-screen'
import { finalTableConfig } from '../winners/Config/winners-config'
import { FinalTableItem, FinalTableItemProps } from './components/final-table-item/final-table-item'

interface WinnersFinalTableProps {
  route: {
    params: {
      tournamentId: number
    }
  }
}

interface FinalTableListData {
  tournamentName: string
  prize: number
  finalTableWinners: FinalTableItemProps[]
  date: string
}

export const WinnersFinalTable = (props: WinnersFinalTableProps): React.JSX.Element => {
  const {
    FinalTableScreen: { screenBackgroundImage, header, topSection }
  } = finalTableConfig

  const { tournamentId = 0 } = props.route.params || {}
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<FinalTableListData>({
    finalTableWinners: [],
    prize: 0,
    tournamentName: '',
    date: ''
  })

  const { finalTableWinners = [], prize = 0, tournamentName = '', date = '' } = data
  const store = useStores()

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    try {
      const fetchedData = await store.TournamentWinnersStore.fetchTournamentWinners(tournamentId)
      if (fetchedData) {
        setData(fetchedData.finalTableList[0])
      }
    } catch (error) {
      console.error('Error fetching tournament winners:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const keyExtractor = (item: FinalTableItemProps): string => `final-table-item-${item.userId}`

  const renderItem = ({ item }: { item: FinalTableItemProps }): React.JSX.Element => <FinalTableItem {...item} />

  return (
    <CustomImageBackground source={{ uri: screenBackgroundImage }} style={styles.SceneContainer}>
      <ScreenHeader containerStyle={{ backgroundColor: colors.transparent }} title={header.title} />
      {isLoading
        ? (
          <LoadProgress absoluteCenter />
        )
        : finalTableWinners.length
          ? (
            <CustomView style={styles.Container}>
              <CustomView style={styles.TitleContainer}>
                <CustomImage style={styles.Arrow} source={{ uri: topSection.arrowImage }} />
                <CustomFastText style={[styles.Title, { color: topSection.titleTextColor }]}>
                  {TOURNAMENT_SHORT_NAME_MAPPING_BY_TOURNEY_NAME[TOURNAMENT_NAME_MAPPING_BY_TOURNEY_ID[tournamentId]] || tournamentName}
                </CustomFastText>
                <CustomImage style={[styles.Arrow, styles.Rotate]} source={{ uri: topSection.arrowImage }} />
              </CustomView>
              <CustomView style={styles.PrizeContainer}>
                <CustomFastText style={styles.PrizeText}>
                  { formatDate(date, DATE_FORMAT.DD_Mmm_YYYY) }
                </CustomFastText>
              </CustomView>
              <CustomView style={styles.ListContainer}>
                <CustomFlatList
                  contentContainerStyle={styles.ListContentContainer}
                  data={data.finalTableWinners}
                  renderItem={renderItem}
                  keyExtractor={keyExtractor}
                  showsVerticalScrollIndicator={false}
                />
              </CustomView>
            </CustomView>
          )
          : (
            <WinnersErrorScreen onPressRetry={onPressRetryButton} />
          )}
    </CustomImageBackground>
  )
}