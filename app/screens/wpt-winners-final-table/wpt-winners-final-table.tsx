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
import React, { useEffect, useState } from 'react'
import { FinalTableItem, FinalTableItemProps } from './components/final-table-item/final-table-item'
import { styles } from './wpt-winners-final-table.styles'
import { WPTErrorScreen } from '../wpt-winners/components/wpt-error-screen/wpt-error-screen'

interface WPTWinnersFinalTableProps {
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

export const WPTWinnersFinalTable = (props: WPTWinnersFinalTableProps) => {
  const { tournamentId = 0 } = props.route.params || {}
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<FinalTableListData>({ finalTableWinners: [], prize: 0, tournamentName: '' })
  const { finalTableWinners = [], prize = 0, tournamentName = '' } = data || {}
  const store = useStores()

  const fetchData = async () => {
    setIsLoading(true)
    const data = await store.TournamentWinnersStore.fetchTournamentWinners(tournamentId)

    if (data) {
      setData(data?.finalTableList?.[0])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
    return () => {
      setData({ finalTableWinners: [], prize: 0, tournamentName: '' })
    }
  }, [])

  const onPressRetryButton = () => {
    fetchData()
  }

  const keyExtractor = (item: FinalTableItemProps) => `final-table-item-${item.userId}`

  const renderItem = ({ item }) => <FinalTableItem {...item} />

  return (
    <CustomImageBackground source={images.image_wpt_final_events_bg} style={styles.SceneContainer}>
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
              <WPTErrorScreen onPressRetry={onPressRetryButton} />
            )}
      </>
    </CustomImageBackground>
  )
}
