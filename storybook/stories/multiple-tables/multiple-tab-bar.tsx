import React from 'react'
import { styles } from './multiple-tables.styles'
import { Text, View, TouchableOpacity } from 'react-native'
import Animated from 'react-native-reanimated'

interface Navigation {
    navigate?: (arg) => void
    emit?: (arg) => any
}

interface State {
    routes?: Array<any>
    index?: number
}

interface HeaderProps {
    state?: State
    descriptors?: object
    navigation?: Navigation
    position?: number
    tableId?: Array<number>
    setTables?: (arg) => void
    joinSimilar?: () => Promise<number>
}

export const MultipleTabBar: React.FunctionComponent<HeaderProps> = ({
  state,
  navigation,
  joinSimilar,
}) => {
  return (
    <View style={styles.HeaderTabContainer}>
      {state.routes.map((route, index) => {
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

        return (
          <TouchableOpacity
            key={`tab${index}`}
            onPress={onPress}
            style={[styles.HeaderTab, isFocused && styles.HeaderTabFocus]}
          >
            <Animated.Text style={{}}>{`Table-${index + 1}`}</Animated.Text>
          </TouchableOpacity>
        )
      })}
      {state.routes.length < 3 && (
        <TouchableOpacity
          style={styles.JoinSimilarButton}
          onPress={async () => {
            const id = await joinSimilar()
            id && navigation.navigate(`Table_${id}`)
          }}
        >
          <Text style={styles.JoinSimilarText}>Join Similar</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}
