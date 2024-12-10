import { CustomFastText, CustomFlatList, CustomImage, CustomImageBackground, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  convertNumberToCommasKLC,
  images,
  TOURNAMENT_NAME_MAPPING_BY_TOURNEY_ID,
  TOURNAMENT_SHORT_NAME_MAPPING_BY_TOURNEY_NAME
} from '@utils'
import React, { JSX, useEffect, useState } from 'react'
import { IpmErrorScreen } from '../tournament-winners/components/ipm-error-screen/ipm-error-screen'
import { FinalTableItem, FinalTableItemProps } from './components/final-table-item/final-table-item'
import { styles } from './tournament-winners-final-table.styles'

interface TournamentWinnersFinalTableProps {
  route: {
    params: {
      tournamentId: number
    }
  }
}

interface FinalTableListData {
  tournamentName: string
  prize: number
  finalTableWinners: Array<FinalTableItemProps>
}

export const TournamentWinnersFinalTable = (props: TournamentWinnersFinalTableProps): JSX.Element => {
  const { tournamentId = 0 } = props.route.params || {}
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<FinalTableListData>({ finalTableWinners: [], prize: 0, tournamentName: '' })
  const { finalTableWinners = [], prize = 0, tournamentName = '' } = data || {}
  const store = useStores()

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    const tournamentWinnersData = await store.TournamentWinnersStore.fetchTournamentWinners(tournamentId)
    if (tournamentWinnersData) {
      setData(tournamentWinnersData?.finalTableList?.[0])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
    return (): void => {
      setData({ finalTableWinners: [], prize: 0, tournamentName: '' })
    }
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const keyExtractor = (item: FinalTableItemProps): string => `final-table-item-${item.userId}`

  const renderItem = ({ item }): JSX.Element => <FinalTableItem {...item} />

  return (
    <CustomImageBackground source={images.image_final_table_screen_bg} style={styles.SceneContainer}>
      <ScreenHeader containerStyle={{ backgroundColor: colors.transparent }} title={'Final Table'} />
      <>
        {isLoading
          ? (
            <LoadProgress absoluteCenter={true} />
          )
          : finalTableWinners?.length
            ? (
              <CustomView style={styles.Container}>
                <CustomView style={styles.TitleContainer}>
                  <CustomImage style={styles.Arrow} source={images.image_gradient_arrow} />
                  <CustomFastText style={styles.Title}>
                    {TOURNAMENT_SHORT_NAME_MAPPING_BY_TOURNEY_NAME[TOURNAMENT_NAME_MAPPING_BY_TOURNEY_ID[tournamentId]] || tournamentName}
                  </CustomFastText>
                  <CustomImage style={[styles.Arrow, styles.Rotate]} source={images.image_gradient_arrow} />
                </CustomView>
                <CustomView style={styles.PrizeContainer}>
                  <CustomFastText style={styles.PrizeText}>{'Prize Pool: '}</CustomFastText>
                  <CustomFastText style={[styles.PrizeText, styles.PrizeAmount]}>
                    {`${translate('common.rupee')}${convertNumberToCommasKLC(prize)}`}
                  </CustomFastText>
                </CustomView>
                <CustomView style={styles.ListContainer}>
                  <CustomFlatList
                    contentContainerStyle={styles.ListContentContainer}
                    data={data?.finalTableWinners}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    showsVerticalScrollIndicator={false}
                  />
                </CustomView>
              </CustomView>
            )
            : (
              <IpmErrorScreen onPressRetry={onPressRetryButton} />
            )}
      </>
    </CustomImageBackground>
  )
}
