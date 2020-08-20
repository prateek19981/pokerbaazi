import React, { FunctionComponent as Component } from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-list.styles'
import { useObserver } from 'mobx-react-lite'
import PlayerIcon from './assets/playerIcon.svg'
import { TableListProps } from './table-list.props'
import { useStores } from '@models'
import { addKLCToNumber } from '@utils'

const chips = require('./assets/chips.png')

export const TableList: Component<TableListProps> = props => {
  const store = useStores()
  const tableList = store.TourneyStore.MainTourneyDetails.tableList

  const addKLC = (value: number) => {
    const result = value.toString()
    const len = result.length
    if (len > 4) {
      return addKLCToNumber(value)
    }
    return result
  }

  const renderItems = () => {
    return tableList.map((item, index) => {
      const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
      return (
        <View style={styles.CardWrapper} key={index}>
          <View style={styles.CardContainer}>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableCircle}>
                <Text style={styles.TableDetails}>{tableNumber}</Text>
              </View>
            </View>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableContentIcon}>
                <PlayerIcon style={styles.MR5} />
                <Text style={styles.TableDetails}>{item.playerCount}</Text>
              </View>
            </View>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableContentIcon}>
                <Image source={chips} style={styles.MR5} />
                <Text style={styles.TableDetails}>
                  {addKLC(item.maxStake)}/{addKLC(item.minStake)}
                </Text>
              </View>
            </View>
            <View style={[styles.TableDetailsContainer, styles.Flex01]}>
              <View
                style={styles.Arrow}
                onStartShouldSetResponder={() => {
                  return true
                }}
              />
            </View>
          </View>
        </View>
      )
    })
  }

  return useObserver(() => (
    <View style={styles.Container}>
      <View style={[styles.HeaderContainer, styles.H30]}>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Table</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Players</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Min/Max</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.ContentContainer}>
        <TouchableOpacity activeOpacity={1}>{renderItems()}</TouchableOpacity>
      </ScrollView>
    </View>
  ))
}
