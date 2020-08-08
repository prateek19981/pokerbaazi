import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Modal } from '../../components/modal/modal'
import { FlatList, Text, View, Image, TouchableOpacity } from 'react-native'
import { BlindStructureModalScreenStyles as styles } from './blind-structure-modal-screen.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../../../models'
import { addKLCToNumber } from '../../../../utils/format'
import ArrowAboveIcon from './assets/arrow-above-icon.svg'

export interface BlindStructureModalScreenProps {
  route: any
}

export const BlindStructureModalScreen: FunctionComponent<BlindStructureModalScreenProps> = observer(() => {

  const store = useStores()

  const stakeDetails = store.TourneyStore.tourneyDetails.stakeDetails

  const addKLC = (value: number) => {
    const result = value.toString()
    const len = result.length
    if (len > 4) {
      return addKLCToNumber(value)
    }
    return result
  }

  const renderTableItem = ({ item }) => (
    <View style={[styles.row, { height: 50 }]}>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {addKLC(item.level)}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {addKLC(item.smallBlind)} /  {addKLC(item.bigBlind)} </Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {addKLC(item.ante)}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {addKLC(item.levelPeriod)}</Text>
      </View>
    </View>
  )

  const renderTableHeader = () => (
    <View style={styles.header}>
      <View style={styles.column}>
        <Text style={styles.minion}> Level</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.minion}> Blinds </Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.minion}> Ante</Text>
      </View>
      <View style={[styles.column, { flexDirection: 'row' }]}>
        <Text style={styles.minion}> Blinds Up</Text>
        {/* <ArrowAboveIcon /> */}
      </View>
    </View>
  )
  return (
    <Modal title={'Blind Structure'}>
      <View style={{ height: 400 }}>
        <FlatList
          data={stakeDetails}
          bounces={true}
          scrollEnabled={true}
          overScrollMode={'always'}
          renderItem={item => renderTableItem(item)}
          keyExtractor={(item, index) => `blind-${index}`}
          ListEmptyComponent={() => (
            <View style={styles.empty}>
              <Text>Error in loading data!</Text>
            </View>
          )}
          ListHeaderComponent={renderTableHeader}
        />
      </View>
    </Modal>
  )
})
