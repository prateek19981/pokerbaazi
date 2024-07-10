import React from 'react'
import { 
  Icon, 
  BottomSheetDialogProps
} from '@components'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { useStores } from '@models'

export const TooltipWithBottomsheet = observer((props: any) => {

  const store = useStores()

  const { header = '', message = '', imageSource, iconColor, iconSize} = props
  const openBottomSheet = () => {
    const data: BottomSheetDialogProps = { header, message, imageSource, children: null, enableDynamicSizing: true }
    store.ToasterStore.showBottomSheetDialog(data, {translate: false})
  }

  return(<Icon 
    onPress={() => {
      openBottomSheet()
    }}
    name={'info-icon-big'} 
    color={iconColor || colors.palette.grayBE} 
    size={iconSize || 16} />)
})