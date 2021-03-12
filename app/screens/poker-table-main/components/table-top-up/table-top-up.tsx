import React, { useCallback } from 'react'
import { useStores } from '@models'
import { CustomImage } from '@components'
import { TouchableOpacity } from 'react-native'
import { images } from '@utils'
import { observer } from 'mobx-react-lite'
import { styles } from './table-top-up.styles'
import * as Haptics from 'expo-haptics'

const notTourneyIds = [1, 9]

export const PokerTableTopUp: React.FunctionComponent = observer(() => {
  const store = useStores()

  const handleOpenTopUp = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    store.PokerTables.setShowTopup(true)
  }, [])

  const showTopUpButton = notTourneyIds.includes(store.PokerTables?.activeTable?.lobbyId) && store.PokerTables?.activeTable?.userSeated

  return (
    <>
      {showTopUpButton
        ? <TouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp}>
          <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} />
        </TouchableOpacity>
        : null
      }
    </>
  )
})
