import React, { useEffect, useMemo, useCallback, useRef } from 'react'
import { Image, TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { PokerTableViewProps } from './poker-table-view.props'
import { Device } from '@utils'

export const custom = StyleSheet.create({
  RoomIdText: {
    position: 'absolute',
    width: 150,
    height: 18,
    marginLeft: -75 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -9 * Device.tableScale + Device.tableHeight / 2,
    textAlign: 'center',
    color: colors.palette.whiteFF,
  }
})

export const PokerTableViewTest: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { table } = props
  const navigation = useNavigation()
  const store = useStores()

  useEffect(() => {
    table.setConnected(true)
    table.setInitialized(true)
    table.setPointsReady(true)
    table.setSpawnBlocks(true)
    table.setHideBlocker(true)
  }, [])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />
        <Text style={custom.RoomIdText}>{table.roomId}</Text>
      </View>
    </View>
  )

})
