import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { Button } from 'react-native-elements'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { styles } from './table-events.styles'
import { Screen } from './table-events-screen'
import { colors, Icon } from '@theme'
import { Story, UseCase } from '../../views'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

const iconSize = 18

const Tab = createBottomTabNavigator()

export const TableEvents: React.FunctionComponent = observer(() => {
  const store = useStores()
  const authDetails = store.AuthDetails
  const navigation = useNavigation()
  const [tableIdNavigator, setTableIdNavigator] = useState([1])
  const [isLoggedIn, setLoggedIn] = useState<boolean>(authDetails.isLoggedIn)
  const joinSimilarDisabled = !authDetails.isLoggedIn || tableIdNavigator.length >= 3

  useFocusEffect(
    useCallback(() => {
      setTableIdNavigator([1])
    }, []),
  )

  useEffect(() => {
    if (tableIdNavigator.length > 1) navigation.navigate(`Table-${tableIdNavigator.length}`)
  }, [navigation, tableIdNavigator])

  const leaveTableDisabled = !authDetails.isLoggedIn || tableIdNavigator.length <= 1
  const leaveTable = index => {
    try {
      if (!leaveTableDisabled) {
        setTableIdNavigator(table => table.filter((ele, idx) => idx !== index))
        // TODO: Rewrite this!
        const tableId = Array.from(store.OpenGameTables.openTables)[index][0]
        store.OpenGameTables.removeGameTableConnection(tableId)
      }
    } catch (error) {
      console.error('Error from leaveTable: ', error)
    }
  }

  function TabBar({ state, descriptors, navigation }) {
    const focusedOptions = descriptors[state.routes[state.index].key].options

    if (focusedOptions.tabBarVisible === false) {
      return null
    }
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const inset = useSafeAreaInsets()
    return (
      <SafeAreaView style={{ backgroundColor: colors.palette.white }} edges={['bottom']}>
        <View style={styles.TableTabsContainer}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key]
            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                  ? options.title
                  : route.name

            const isFocused = state.index === index

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              })

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name)
              }
            }

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              })
            }

            return (
              <TouchableOpacity
                activeOpacity={0.6}
                key={label}
                accessibilityRole="button"
                accessibilityStates={isFocused ? ['selected'] : []}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                testID={options.tabBarTestID}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.TabContainer}
              >
                <Text style={[styles.TabLabel, { color: isFocused ? colors.palette.blue : colors.palette.grey }]}>
                  {label}
                </Text>
                {tableIdNavigator.length > 1 && <TouchableOpacity
                  activeOpacity={0.6}
                  style={styles.CrossTabContainer}
                  onPress={() => leaveTable(index)}
                >
                  <Icon name={'header-cross'} size={iconSize} color={'black'} />
                </TouchableOpacity>}
              </TouchableOpacity>
            )
          })}
          {!joinSimilarDisabled && (
            <TouchableOpacity
              style={styles.TabPlusContainer}
              onPress={() => {
                setTableIdNavigator(prv => [...prv, prv[prv.length - 1] + 1])
              }}
            >
              <Icon name={'addition'} size={20} color={'black'} />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    )
  }
  if (authDetails.isLoggedIn) {
    return (
      <Tab.Navigator tabBar={props => <TabBar {...props} />}>
        {tableIdNavigator.map((id, index) => (
          <Tab.Screen
            key={`table_${id}_${index}`}
            name={`Table-${index + 1}`}
            component={Screen}
            initialParams={{ index }}
            options={{ tabBarLabel: `Table ${id}` }}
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
