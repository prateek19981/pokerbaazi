import React, { useCallback } from 'react'
import { FlatList, Text, View } from 'react-native'
import { CardView, LoadProgress, OverlapCardHolder } from '@components'
import { styles } from './summary.styles'
import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC } from '@utils'

interface SummaryProps {}

const ITEM_HEIGHT = 115

export const Summary = observer((props: SummaryProps) => {
  const rootStore = useStores()
  const { handHistorySummaryList, isHandHistoryDetailLoading } = rootStore.GamingHistoryStore

  const renderItem = useCallback(({ item, index }) => {
    return <HandRecord {...item}/>
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.FullFlex}>
      {isHandHistoryDetailLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <FlatList
          data={handHistorySummaryList}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
          getItemLayout={getItemLayout}
        />
      )}
    </View>
  )
})

const HandRecord = (props) => {
  const { playerCards, position, username, winLoss, winType, isMuckEnabled } = props
  const SVG = winLoss > 0 ? UpArrow : DownArrow
  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.HeaderContainer}>
        <View style={styles.ActionTextContainer}>
          <Text style={styles.ActionText}>{position}</Text>
        </View>
        <Text style={styles.HaederText}>{username}</Text>
      </View>
      <View style={styles.BodyContainer}>
        <OverlapCardHolder cards={[playerCards]}/>
        <View>
          <View style={styles.AmountTextContainer}>
            <Text style={styles.AmountText}>{convertNumberToCommasKLC(winLoss, true)}</Text>
            <SVG/>
          </View>
          <Text style={styles.PostionText}>{isMuckEnabled ? 'Muck' : winType}</Text>
        </View>
      </View>
    </CardView>
  )
}
