import React, { useEffect } from 'react'
import { PokerTableViewProps } from './poker-table-view.props'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { Image, Text, View } from 'react-native'
import { styles } from './poker-table-view.styles'
import { images } from './poker-table-view.images'

export const PokerTableViewTest: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { table } = props
  const navigation = useNavigation()
  const store = useStores()

  useEffect(() => {
    table.setHideBlocker(true)
  }, [])

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />
        <Text style={styles.CenteredText}>RoomId: {table.roomId}</Text>
      </View>
    </View>
  )

})
