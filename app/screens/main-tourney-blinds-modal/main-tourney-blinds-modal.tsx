import * as React from 'react'
import { FunctionComponent } from 'react'
import { SwipeModal } from '../../components'
import { FlatList, Text, View, Image, TouchableOpacity } from 'react-native'
import { styles } from './main-tourney-blinds-modal.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { addKLCToNumber } from '../../utils'
import ArrowAboveIcon from './assets/arrow-above-icon.svg'

export interface MainTourneyBlindsModalProps {
  route: any
}

export const MainTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = observer(() => {
  const store = useStores()

  const stakeDetails = store.TourneyStore.MainTourneyDetails.stakeDetails

  const addKLC = (value: number) => {
    const result = value.toString()
    const len = result.length
    if (len > 4) {
      return addKLCToNumber(value)
    }
    return result
  }

  const renderTableItem = ({ item }) => (
    <View style={[styles.Row, { height: 50 }]}>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {addKLC(item.level)}</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {addKLC(item.smallBlind)} /  {addKLC(item.bigBlind)} </Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {addKLC(item.ante)}</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {addKLC(item.levelPeriod)}</Text>
      </View>
    </View>
  )

  const renderTableHeader = () => (
    <View style={styles.Header}>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Level</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Blinds </Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Ante</Text>
      </View>
      <View style={[styles.Column, { flexDirection: 'row' }]}>
        <Text style={styles.Minion}> Blinds Up</Text>
        {/* <ArrowAboveIcon /> */}
      </View>
    </View>
  )
  return (
    <SwipeModal title={'Blind Structure'}>
      <View style={{ height: 400 }}>
        <FlatList
          data={stakeDetails}
          bounces={true}
          scrollEnabled={true}
          overScrollMode={'always'}
          renderItem={item => renderTableItem(item)}
          keyExtractor={(item, index) => `blind-${index}`}
          ListHeaderComponent={renderTableHeader}
          ListEmptyComponent={() => (
            <View style={styles.Empty}>
              <Text>Error in loading data!</Text>
            </View>
          )}
        />
      </View>
    </SwipeModal>
  )
})
