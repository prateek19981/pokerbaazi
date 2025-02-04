import { CustomFastText, CustomFlatList, CustomImage, CustomView, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { DATE_FORMAT, formatDate, images } from '@utils'
import React, { useEffect, useState } from 'react'
import { FinalTableItem, FinalTableItemProps } from './components/final-table-item'
import { styles } from './nps-winners-final-table.styles'
import { NPSHeaderBackground } from '@components'
import { translate } from '@translate'

interface NPSWinnersFinalTableProps {
  route: {
    params: {
      tournamentId: number
      tournamentName: string
      startDate: string
    }
  }
}

interface FinalTableListData {
  tournamentName: string
  prize: number
  date: string
  finalTableWinners: Array<FinalTableItemProps>
}

export const NPSWinnersFinalTable = (props: NPSWinnersFinalTableProps) => {
  const { tournamentId = 0 } = props.route.params || {}
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<FinalTableListData>({ finalTableWinners: [], prize: 0, tournamentName: '', date: ''})
  const { finalTableWinners = [], prize = 0, tournamentName = '', date = '' } = data || {}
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
    return (): void => {
      setData({ finalTableWinners: [], prize: 0, tournamentName: '', date: '' })
    }
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const keyExtractor = (item: FinalTableItemProps): string => `final-table-item-${item.userId}`

  const renderItem = ({ item }) => <FinalTableItem {...item} tournamentId={tournamentId} tournamentName={tournamentName || props.route.params?.tournamentName} />

  return (
    <CustomView style={styles.SceneContainer}>
      <NPSHeaderBackground />
      <ScreenHeader containerStyle={{ backgroundColor: colors.transparent }} title={translate('nps.finalTable.header')} />
      <CustomView style={styles.Container}>
        <CustomView style={styles.TitleContainer}>
          <CustomImage style={styles.Arrow} source={images.image_gradient_arrow} />
          <CustomFastText style={styles.Title}>
            {tournamentName || props.route.params?.tournamentName}
          </CustomFastText>
          <CustomImage style={[styles.Arrow, styles.Rotate]} source={images.image_gradient_arrow} />
        </CustomView>
        <CustomView style={styles.PrizeContainer}>
          <CustomFastText style={[styles.PrizeText, styles.PrizeAmount]}>
            { formatDate(date || props.route.params?.startDate, DATE_FORMAT.DD_Mmm_YYYY) }
          </CustomFastText>
        </CustomView>
        {isLoading
          ? (
            <LoadProgress absoluteCenter={true} />
          )
          : finalTableWinners?.length
            ? (
              <>
                <CustomView style={styles.ListContainer}>
                  <CustomFlatList
                    contentContainerStyle={styles.ListContentContainer}
                    data={data?.finalTableWinners}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    showsVerticalScrollIndicator={false}
                  />
                </CustomView>
              </>
            )
            : (
              <GenericErrorLottie
                detail={translate('nps.finalTable.noDataTitle')}
                info={translate('nps.finalTable.noDataInfo')}
                style={styles.ErrorImage}
                errorDetailStyle={styles.ErrorDetailStyle}
                errorInfoStyle={styles.ErrorInfoStyle}
                lottieSource={images.image_ipm_no_internet}
                isLottie={false}
                isImage={true}
                actionText={translate('nps.finalTable.actionText')}
                actionTextStyle={styles.ActionText}
                onPress={onPressRetryButton}
                buttonStyle={styles.ButtonStyle}
              />
            )}
      </CustomView>
    </CustomView>
  )
}
