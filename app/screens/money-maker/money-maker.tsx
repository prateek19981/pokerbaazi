import React, { useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomFlatList, CustomImage, CustomLottieView, CustomFastText, CustomTouchableOpacity, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import { Lotties } from '@assets'
import { translate } from '@translate'

import { MoneyMakerListingCard } from './components'

import { styles } from './money-maker.styles'

const keyExtractor = (item : { tournamentName: string }) => `${item.tournamentName}`

export const MoneyMaker = observer(() => {

  const store = useStores()
  const [dataList, setDataList] = useState([])
  const [isLoading, setLoading] = useState(true)
  const navigation = useNavigation()

  const fetchData = useRef(async () => {
    try {
      const response = await store.WinnersStore.fetchMoneyMakersList()
      setDataList(response.winnersListData)
      setLoading(false)
    } catch (error) {}
  }).current

  useEffect(() => {
    fetchData()
  }, [])

  const renderItem = useRef(({ item }) => {
    return <MoneyMakerListingCard date={item.date} winnersList={item.winners} tournamentName={item.tournamentName} />
  }).current

  const renderHeader = useMemo(() => {
    return (
      <CustomView>
        <CustomTouchableOpacity onPress={() => navigation.navigate('HomeTourney', { screen: 'TAB3' })}>
          <CustomImage source={images.money_maker_banner} style={styles.BannerImage} />
        </CustomTouchableOpacity>
        {!isLoading && (
          <CustomView style={styles.CountDownContainer}>
            <CustomLottieView
              style={styles.BraceletLottie}
              source={Lotties.MoneyMakerBracelet}
              resizeMode={'contain'}
              loop={true}
              autoPlay={true}
            />
            <CustomFastText style={styles.CountDownNumber}>{`${30 - dataList.length}`}</CustomFastText>
            <CustomFastText style={styles.CountDownText}>{translate(`moneyMaker.moreBracelets`)}</CustomFastText>
          </CustomView>
        )}
      </CustomView>
    )
  }, [isLoading])

  return (
    <>
      <ScreenHeader title="The MoneyMaker" />
      <CustomFlatList
        data={dataList}
        contentContainerStyle={styles.FlatListContainer}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
      {isLoading && <LoadProgress visible={true} absoluteCenter={true} />}
    </>
  )
})
