import React, { useCallback } from 'react'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './table-bonus-button-styles'
import { images } from '@utils'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'


type Props = {
  table: any
}
export const TableFTDBonusButton = observer((props: Props) => {
  const { table } = props
  const navigation = useNavigation()
  const store = useStores()
  const {ftdBonusAmount} = store.CashierStore

  const handlePress = useCallback(() => {
    navigation.navigate('FTDBonusDetails', {
      goBackRouteParams: { openTableIds: null },
      goBackRoute: 'PokerTableMain',
    })
  }, [table])

  if ( ftdBonusAmount > 0 ) {
    return (
      <CustomTouchableOpacity style={styles.TableBonusButton} onPress={handlePress}>
        <CustomImage source={images['released-bonus']} style={styles.BonusIcon} />
      </CustomTouchableOpacity>
    )
  }

  return null
})
