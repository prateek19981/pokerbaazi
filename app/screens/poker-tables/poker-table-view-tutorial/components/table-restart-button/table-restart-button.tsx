import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { styles } from './table-restart-button.styles'
import { View } from 'react-native'
import { translate } from '@translate'
import { PokerModalCommon } from '../../../../../screens/poker-tables/poker-modals'

interface TableRestartButtonProps {
  table: any
  modals: any
  blocks: any
}

export const TableRestartButton = observer((props: TableRestartButtonProps) => {
  const { table, modals, blocks } = props
  const commonModalRef = useRef(null)

  const playGameplay = () => {
    if (!table?.pausedManually) {
      table?.toggleTutorialPlay(true)
    }
    commonModalRef.current.hide()
  }

  const restartGameplay = async () => {
    // hiding all the data
    commonModalRef.current.hide()
    modals.tooltip?.current?.hide()
    modals.tableTutorialAnimations?.current?.hideAllAnimations()
    modals.tableTutorialAnimations?.current?.hidePlaceholders()
    modals.reviewHandRanking?.current?.hide()
    blocks.dealer?.current?.getByIndex()?.hide(false)

    /** Resetting table data and other flags */
    modals.narratorText?.current?.resetHandler()
    table?.restartTutorial()
  }

  const handlePress = async () => {
    table?.toggleTutorialPlay(false)
    commonModalRef.current.show({
      message: translate('tutorial.restartTableInfoMessage'),
      buttons: [
        { label: 'Restart', handler: restartGameplay },
        { label: 'Cancel', handler: playGameplay },
      ],
    })
  }

  return (
    <>
      <PokerModalCommon ref={commonModalRef} />
      <View style={styles.Container}>
        <CustomTouchableOpacity style={styles.TableRestartButton} onPress={handlePress}>
          <CustomImage source={images['image_restart_button']} style={styles.RestartButton} />
        </CustomTouchableOpacity>
        <CustomText style={styles.RestartText}>{translate('tutorial.restart')}</CustomText>
      </View>
    </>
  )
})
