import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { Image, TouchableOpacity, View, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { PokerTableViewProps } from './poker-table-view.props'

export const PokerTableViewTest: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { table } = props
  const navigation = useNavigation()
  const store = useStores()

  useEffect(() => {
    table.setConnected(true)
    table.setInitialized(true)
    table.setSpawnBlocks(true)
  }, [])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />
        <Text>{table.roomId}</Text>
      </View>
    </View>
  )

})
