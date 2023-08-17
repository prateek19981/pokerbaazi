import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-next-button.styles'
interface TableNextButtonProps {
  table: any
}

export const TableNextButton = observer((props: TableNextButtonProps) => {
  const { table } = props

  const handleLongPress = () => {
    table.showTooltip({
      title: 'Next   ',
      modalContainerStyle: {
        top: Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale),
      },
      customImageName: 'image_right_arrow_tooltip',
    })
  }

  const handlePressOut = () => {
    table.hideTooltip()
  }

  return table?.showControllerButton ? (
    <CustomTouchableOpacity
      activeOpacity={0.5}
      style={styles.TableNextButton}
      onPress={table?.playNextStep}
      onLongPress={handleLongPress}
      onPressOut={handlePressOut}
      delayLongPress={500}
    >
      <CustomImage source={images['image_next_button']} style={styles.NextButton} />
    </CustomTouchableOpacity>
  ) : null
})
