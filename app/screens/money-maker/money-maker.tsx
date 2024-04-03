import React, { useEffect, useMemo, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomFlatList,
  CustomImage,
  CustomLottieView,
  CustomFastText,
  CustomTouchableOpacity,
  CustomView,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { useStores } from '@models'
import { MoneyMakerListingCard } from './components'
import { images } from '@utils'
import { Lotties } from '@assets'
import { styles } from './money-maker.styles'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'

interface MoneyMakerProps {}

const keyExtractor = (item) => `${item.tournamentName}`

export const MoneyMaker: React.FC<MoneyMakerProps> = observer(() => {
  const store = useStores()
  const [dataList, setDataList] = useState([])
  const [isLoading, setLoading] = useState(true)
  const navigation = useNavigation()

  async function fetchData() {
    try {
      const response = await store.WinnersStore.fetchMoneyMakersList()
      setDataList(response.winnersListData)
      setLoading(false)
    } catch (error) {}
  }

  useEffect(() => {
    fetchData()
  }, [])

  const renderItem = ({ item }) => {
    return <MoneyMakerListingCard date={item.date} winnersList={item.winners} tournamentName={item.tournamentName} />
  }

  const renderHeader = useMemo(() => {
    return (
      <CustomView>
        <CustomTouchableOpacity
          onPress={() =>
            navigation.navigate('HomeTourney', {
              screen: 'TAB3',
            })
          }
        >
          <CustomImage source={images.money_maker_banner} style={styles.BannerImage} />
        </CustomTouchableOpacity>
        {!isLoading && (
          <CustomView style={styles.CountDownCotainer}>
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
        contentContainerStyle={styles.FlatlistContainer}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
      {isLoading && <LoadProgress visible={true} absoluteCenter={true} />}
    </>
  )
})
