import React, { useLayoutEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Alert, Text, TouchableOpacity, View } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import { Button } from 'react-native-elements'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from '../table-events.styles'
import { Screen } from '../table-events-screen'
import { colors } from '@theme'
import { Story, UseCase } from '../../../views'

const white = colors.background
const iconSize = 20
const roomId = 100406
const serverId = 1
const tournamentId = 1
const gameType = 1

const Tab = createMaterialTopTabNavigator()

export const TableEvents: React.FunctionComponent = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [tableId, setTableId] = useState<Array<number>>([])
  const [isLoggedIn, setLoggedIn] = useState<boolean>(store.isLoggedIn)

  const joinSimilarDisabled = !store.isLoggedIn || tableId.length >= 3
  const joinSimilar = async () => {
    try {
      if (!joinSimilarDisabled) {
        const currentTableId = tableId[tableId.length - 1] + ''
        const table = await store.GameTables.get(currentTableId)
        const similarTableId = await table.getSimilarTable()
        if (similarTableId) {
          setTableId(table => [...table, similarTableId])
          navigation.navigate(`Table_${similarTableId}`)
        } else {
          Alert.alert("Didn't find a similar table")
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  const leaveTableDisabled = !store.isLoggedIn || tableId.length <= 1
  const leaveTable = () => {
    const id = tableId[tableId.length - 1]
    try {
      if (!leaveTableDisabled) {
        setTableId(table => table.filter(ele => ele !== id))
        store.removeGameTableConnection(id)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useLayoutEffect(() => {
    store.isLoggedIn &&
      navigation.setOptions({
        headerRight: () => (
          <View style={styles.HeaderRight}>
            <TouchableOpacity
              onPress={joinSimilar}
              disabled={joinSimilarDisabled}
              style={[styles.HeaderButtons, joinSimilarDisabled && styles.DisabledButton]}
            >
              <Icon name="plus" size={iconSize} color={white} />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={leaveTableDisabled}
              style={[styles.HeaderButtons, leaveTableDisabled && styles.DisabledButton]}
              onPress={leaveTable}
            >
              <Icon name="minus" size={iconSize} color={white} />
            </TouchableOpacity>
          </View>
        ),
      })
  })

  useFocusEffect(
    React.useCallback(() => {
      ;(async () => {
        if (store.isLoggedIn) {
          try {
            const tableId = await store.createGameTableConnection(roomId, serverId, tournamentId, gameType)
            await store.CashGameStore.groups.fetch()
            setTableId(table => table.concat([tableId]))
            setLoggedIn(store.isLoggedIn)
          } catch (error) {
            console.error('Error at login: ', error)
          }
        }
      })()
    }, []),
  )

  if (isLoggedIn && tableId.length > 0) {
    return (
      <Tab.Navigator
        tabBarOptions={{
          labelStyle: styles.LabelNavigator,
        }}
      >
        {tableId.map((id, index) => (
          <Tab.Screen
            key={`table_${id}_${index}`}
            name={`Table_${id}`}
            component={Screen}
            initialParams={{ tableId: id }}
            options={{ tabBarLabel: `Table ${index + 1}` }}
          />
        ))}
      </Tab.Navigator>
    )
  } else {
    return (
      <Story>
        <UseCase style={styles.Container}>
          <Text style={styles.StoryDescription}>
            This story help you debug/view game table events in real time by joining a random table. Please login to
            start.
          </Text>
          <Button
            style={styles.LoginButton}
            titleStyle={styles.LoginTitle}
            buttonStyle={styles.LoginButtonContainer}
            title="Login"
            onPress={() => navigation.navigate('Authentication')}
          />
        </UseCase>
      </Story>
    )
  }
})
