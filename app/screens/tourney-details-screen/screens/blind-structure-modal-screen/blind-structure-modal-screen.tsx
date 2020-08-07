import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Modal } from '../../components/modal/modal'
import { FlatList, Text, View, Image, TouchableOpacity } from 'react-native'
import { BlindStructureModalScreenStyles as styles } from './blind-structure-modal-screen.styles'
import ArrowAboveIcon from './assets/arrow-above-icon.svg'
export interface BlindStructureModalScreenProps {
  route: any
}

export const BlindStructureModalScreen: FunctionComponent<BlindStructureModalScreenProps> = ({ route }) => {
  const { data } = route.params

  const renderTableItem = ({ item }) => (
    <View style={[styles.row, { height: 50 }]}>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {item.level}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {item.blinds}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {item.ante}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.paragraph}> {item.blindsUp}</Text>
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
        <ArrowAboveIcon />
      </View>
    </View>
  )
  return (
    <Modal title={'Blind Structure'}>
      <FlatList
        contentContainerStyle={{}}
        data={data}
        bounces={true}
        scrollEnabled={true}
        overScrollMode={'always'}
        renderItem={item => renderTableItem(item)}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={() => (
          <Text style={{ alignSelf: 'center' }}>Error in loading data!</Text>
        )}
        ListHeaderComponent={renderTableHeader}
      />
    </Modal>
  )
}
