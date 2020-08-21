import * as React from 'react'
import { FunctionComponent } from 'react'
import { FlatList, Text, TouchableWithoutFeedback, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './main-tourney-blinds-modal.styles'
import { addKLCToNumber, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export interface MainTourneyBlindsModalProps {
  route: any
}

export const MainTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = observer(() => {
  const store = useStores()
  const stakeDetails = store.TourneyStore.MainTourneyDetails.stakeDetails
  const navigation = useNavigation()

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
        <Text style={styles.Paragraph}>
          {addKLC(item.smallBlind)} / {addKLC(item.bigBlind)}
        </Text>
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
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
        <View style={{ flex: 1 }} />
      </TouchableWithoutFeedback>
      <View style={styles.CloseButtonContainer}>
        <View style={styles.CloseHandleContainer} />
      </View>
      <View style={styles.ModalContainer}>
        <View style={styles.BlindStructure}>
          <Text style={styles.BlindStructureTitle}>Blind Structure</Text>
        </View>
        <View style={styles.ListContainer}>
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
      </View>
    </SafeAreaView>
  )
})
