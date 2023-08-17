import React from 'react'
import { observer } from 'mobx-react-lite'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'
import { styles } from './table-prev-button.styles'

interface TablePrevButtonProps {
  table: any
}

export const TablePrevButton = observer((props: TablePrevButtonProps) => {
  const { table } = props

  const handleLongPress = () => {
    table.showTooltip({
      title: '   Previous',
      modalContainerStyle: {
        top: Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale),
        left: 60 * Device.tableScale
      },
      customImageName: 'image_left_arrow_tooltip',
    })
  }

  const handlePressOut = () => {
    table.hideTooltip()
  }

  return table?.showControllerButton ? (
    <CustomTouchableOpacity
      activeOpacity={0.5}
      style={styles.TablePrevButton}
      onPress={table?.playPreviousStep}
      onLongPress={handleLongPress}
      onPressOut={handlePressOut}
      delayLongPress={500}
    >
      <CustomImage source={images['image_prev_button']} style={styles.PrevButton} />
    </CustomTouchableOpacity>
  ) : null
})
