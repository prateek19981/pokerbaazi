import React, { useEffect, useRef, useState } from 'react'
import WinnerCard from '../components/money-maker-winners/money-maker-winner-card/money-maker-winner-card'
import { styles, WIDTH_SCALE } from './money-maker-winners-gallery.styles'
import { CustomFlatList, CustomText, CustomTouchable, CustomView, ScreenHeader, ShimmerLoader } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { Logger } from '@services'
import { IpmErrorScreen } from '../../tournament-winners/components/ipm-error-screen/ipm-error-screen'
import { YearFilter } from './money-maker-year-filter/money-maker-year-filter'

export const MoneyMakerWinnersGallery = () => {
  const years = ['ALL', '2024', '2023', '2022', '2020', '2018', '2017']

  const store = useStores()
  const [isLoading, setIsLoading] = useState(false)
  const [dataList, setDataList] = useState()
  const [selectedYear, setSelectedYear] = useState('ALL')
  const { isLobbyConnected } = useStores()

  const dataMap = useRef(new Map())

  const fetchData = async (year): Promise<void> => {
    try {
      setIsLoading(true)
      const response = await store.TournamentWinnersStore.fetchMoneymakerBraceletWinners('moneymaker', true, year)
      setDataList(response.maxbraceletwinners)
      dataMap.current.set(selectedYear, response.maxbraceletwinners)
      setIsLoading(false)
    } catch (error) {
      Logger.log(error, 'error in fetch data')
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (dataMap.current.get(selectedYear)){
      setDataList(dataMap.current.get(selectedYear))
    }
    else {
      fetchData(selectedYear)
    }
  }, [selectedYear])

  const onPressRetryButton = (): void => {
    fetchData(selectedYear)
  }

  return (
    <>
      <ScreenHeader containerStyle={styles.Header} title={'Bracelet Winners Gallery'} />
      <CustomView style={styles.container}>
        <CustomView style={styles.yearContainer}>
          <YearFilter
            years={years}
            selectedYear={selectedYear}
            onSelectYear={setSelectedYear}
          />
        </CustomView>
        {isLoading
          ? (
            <ShimmerLoader isShimmer={false} color={colors.palette.red} />

          )
          : (!isLobbyConnected || !dataList )
            ? (
              <IpmErrorScreen onPressRetry={onPressRetryButton} />
            )
            : (
              <CustomView style={styles.gridContainer}>
                <CustomFlatList
                  data={dataList}
                  numColumns={3}
                  renderItem={({ item }) => (
                    <WinnerCard
                      avatarId={item.image}
                      username={item.username}
                      userId={item.user_id}
                      state={item.state}
                      years={item.years}
                      activeAvatar={item.active_avatar}
                      avatarExternalImage={item.avatar_external_image}
                      width={108 * WIDTH_SCALE}
                    />
                  )}
                  keyExtractor={(_, index) => index.toString()}
                  contentContainerStyle={styles.cardGrid}
                  showsVerticalScrollIndicator={false}
                />
              </CustomView>

            )}
      </CustomView>
    </>
  )
}
