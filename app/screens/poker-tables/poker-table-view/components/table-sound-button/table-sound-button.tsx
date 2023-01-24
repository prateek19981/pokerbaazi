import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-sound-button.styles'
import { useStores } from '@models'

interface TableSoundButtonProps {
  table: any
  modals: any
  gameState: any
}

export const TableSoundButton = observer((props: TableSoundButtonProps) => {
  const { table } = props
  const store = useStores()
  const { muteTutorialAudio, setMuteTutorialAudio } = store.AppStateStore

  const handlePress = () => {
    setMuteTutorialAudio(!muteTutorialAudio)
    table.c.fireAnimationEvent('table-mute-unmute-audio', { volume: !muteTutorialAudio ? 0 : 1 })
  }

  const handleLongPress = () => {
    table.c.fireAnimationEvent('table-show-tooltip', {
      title: 'sound',
      modalContainerStyle: { top: Device.tableShift - 2 * Device.tableScale },
      customImageName: 'image_right_arrow_tooltip',
      slideInDirection: 'right'
    })
  }

  const handlePressOut = () => {
    table.c.fireAnimationEvent('table-hide-tooltip')
  }

  if (!table.isTutorial) {
    return null
  }
  return (
    <CustomTouchableOpacity
      style={styles.TableSoundButton}
      onPress={handlePress}
      onLongPress={handleLongPress}
      onPressOut={handlePressOut}
      delayLongPress={500}
    >
      <CustomImage source={images[muteTutorialAudio ? 'image_unmute_button' : 'image_mute_button']} style={styles.SoundButton} />
    </CustomTouchableOpacity>
  )
})
