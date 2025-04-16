import { getImage } from '@assets'
import { CustomFastText, CustomFlatList, CustomImage, CustomImageBackground, CustomView, LoadProgress, ScreenHeader } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { Logger } from '@services'
import { translate } from '@translate'
import { convertNumberToCommasKLC } from '@utils'
import React, { JSX, useCallback, useEffect, useState } from 'react'
import { IpmErrorScreen } from '../../../tournament-winners/components/ipm-error-screen/ipm-error-screen.tsx'
import { MoneyMakerWinnerTile } from '../money-maker-winner-tile'
import { styles } from './money-maker-winners-final-table.styles.ts'

interface MoneyMakerWinnersFinalTableProps {
  route: {
    params: {
      tournamentId?: number
    }
  }
}

interface MoneyMakerFinalTableItemProps {
  fullName: string
  username: string
  userId: string
  amount: number
  rank: number
  dealDone: boolean
  image: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
}

interface FinalTableListData {
  tournamentName?: string
  prize?: number
  finalTableWinners?: Array<MoneyMakerFinalTableItemProps>
}

export const MoneyMakerWinnersFinalTable = (props: MoneyMakerWinnersFinalTableProps): JSX.Element => {
  const { tournamentId = 0 } = props.route.params || {}
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<FinalTableListData>({ finalTableWinners: [], prize: 0, tournamentName: '' })
  const { finalTableWinners = [], prize = 0, tournamentName = '' } = data || {}
  const store = useStores()

  const fetchData = async (): Promise<void> => {
    try {
      setIsLoading(true)
      const tournamentWinnersData = await store.TournamentWinnersStore.fetchTournamentWinners(tournamentId)
      if (tournamentWinnersData) {
        setData(tournamentWinnersData?.finalTableList?.[0])
      }
    }
    catch (e) {
      Logger.log('moneymaker final table error in fetch data', JSON.stringify(e))
    } finally {
      setIsLoading(false)
    }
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

  const keyExtractor = (item: MoneyMakerFinalTableItemProps): string => `final-table-item-${item.userId}`

  const renderItem = useCallback(({ item, index }) => (
    <MoneyMakerWinnerTile
      key={index}
      prizeAmount={item.amount}
      winnerId={item.userId}
      winnerName={item.username}
      rank={item.rank}
      avatarId={item.image}
      activeAvatar={item.activeAvatar}
      state={item.state}
      avatarExternalImage={item.avatarExternalImage}
      isDeal={item.dealDone}
      isCarousel={false}
    />
  ), [])

  return (
    <CustomImageBackground source={getImage('image_the_moneymaker_final_table')} style={styles.SceneContainer}>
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
                  <CustomImage style={styles.Arrow} source={getImage('image_the_moneymaker_final_table_star')} />
                  <CustomFastText style={styles.Title}>
                    {tournamentName}
                  </CustomFastText>
                  <CustomImage style={styles.Arrow} source={getImage('image_the_moneymaker_final_table_star')} />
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
                    data={finalTableWinners}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    showsVerticalScrollIndicator={false}
                  />
                </CustomView>
              </CustomView>
            )
            : (
              <IpmErrorScreen onPressRetry={onPressRetryButton}/>
            )}
      </>
    </CustomImageBackground>
  )
}
