import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Alert, FlatList, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '../../../app/models'
import { Button, ListItem } from 'react-native-elements'
import { colors, fonts } from '@theme'
import { useObserver } from 'mobx-react-lite'
import Icon from 'react-native-vector-icons/FontAwesome'

declare const module

const username = 'sourav24071998'
const password = 'Test@123456'

const animationEvent = [
  'dealCards',
  'showSpinner',
  'stopShowSpinner',
  'revealCards',
  'showWinning',
  'stopShowSpinner',
  'collectChips',
  'betChips',
  'showStaticChips',
  'shiftSeats',
  'resetGameTableConfig',
  'roomConfig',
  'initialCaption',
  'showCardsOnAvatar',
  'showStaticTableCards',
  'showBackCards',
  'resetUserActionBadge',
  'removeBackCards',
]

interface ScreenProps {
  tableId?: Array<number>
  route: any
}

const styles = StyleSheet.create({
  HeaderRight: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginRight: 5 } as ViewStyle,
  ListHeader: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  ListHeaderTitle: { fontSize: 14, padding: 15, color: colors.palette.blue, fontFamily: fonts.regular } as TextStyle,
  ListItemTitle: { color: colors.palette.blue, fontSize: 12, marginBottom: 4, fontFamily: fonts.regular } as TextStyle,
  ListItemSubtitle: { fontSize: 12, fontFamily: fonts.regular } as TextStyle,
  Container: { flex: 1, alignItems: 'center', paddingHorizontal: 50, paddingVertical: 32 } as ViewStyle,
  LoginContainer: { flex: 2, alignItems: 'center' } as ViewStyle,
  DisabledButton: { opacity: 0.5 } as ViewStyle,
  HeaderButtons: { paddingHorizontal: 4 } as ViewStyle,
  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: fonts.regular,
  } as TextStyle,
  LoginButton: { margin: 20, width: 100 } as ViewStyle,
  LoginDescription: { fontFamily: fonts.regular, fontSize: 14 } as TextStyle,
  LoginTitle: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 } as TextStyle,
  LabelNavigator: { fontFamily: fonts.regular, fontSize: 14 } as TextStyle,
})

const Tab = createMaterialTopTabNavigator()

const Screen: React.FunctionComponent<ScreenProps> = ({ route }) => {
  const store = useStores()
  const { tableId } = route.params
  const [logs, setLogs] = useState<{ event: string; data: any }[]>([])
  const tableConnector = useRef(store.GameTables.get(tableId).tableConnector).current

  useEffect(() => {
    animationEvent.forEach(event => {
      tableConnector.on(event, data => {
        setLogs(logs => [{ event, data: data && JSON.stringify(data) }, ...logs])
      })
    })
    return () => {
      tableConnector.removeAllListeners()
      const table = store.GameTables.get(tableId)
      table && table.disconnectGameSocket()
    }
  }, [])

  const _renderListItem = ({ item }) => (
    <ListItem
      title={item.event}
      titleStyle={styles.ListItemTitle}
      subtitle={item.data}
      subtitleStyle={styles.ListItemSubtitle}
      bottomDivider
    />
  )

  const _renderHeader = () => (
    <View style={styles.ListHeader}>
      <Text style={styles.ListHeaderTitle}>TableId: {tableId}</Text>
    </View>
  )

  const _keyExtractor = (item, index) => `TableEvents-${index}`
  return (
    <FlatList
      data={logs}
      ListHeaderComponent={_renderHeader}
      keyExtractor={_keyExtractor}
      renderItem={_renderListItem}
    />
  )
}

storiesOf('Poker Story', module).add('Table Events', () =>
  useObserver(() => {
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
          const tableID = await table.getSimilarTable()
          if (tableID) {
            setTableId(table => [...table, tableID])
            navigation.navigate(`Table_${tableID}`)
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
                <Icon name="plus" size={20} color={'#FFFFFF'} />
              </TouchableOpacity>
              <TouchableOpacity
                disabled={leaveTableDisabled}
                style={[styles.HeaderButtons, leaveTableDisabled && styles.DisabledButton]}
                onPress={leaveTable}
              >
                <Icon name="minus" size={20} color={'#FFFFFF'} />
              </TouchableOpacity>
            </View>
          ),
        })
    })

    const loginHandler = async () => {
      try {
        await store.login(username, password)
        const tableId = await store.createGameTableConnection(100406, 1, 1, 1)
        await store.CashGameStore.groups.fetch()
        setTableId(table => table.concat([tableId]))
        setLoggedIn(true)
      } catch (error) {
        console.error('Error at login: ', error)
      }
    }

    if (isLoggedIn) {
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
        <View style={styles.Container}>
          <Text style={styles.StoryDescription}>
            Here we can join table as a spectator and can view table events.{'\n'} We can join maximum of 3 tables at a
            time.
          </Text>
          <View style={styles.LoginContainer}>
            <Text style={styles.LoginDescription}>Please login to view table events.</Text>
            <Button
              style={styles.LoginButton}
              titleStyle={styles.LoginTitle}
              title="Login"
              loading={store.isLoading}
              onPress={loginHandler}
            />
          </View>
        </View>
      )
    }
  }),
)
