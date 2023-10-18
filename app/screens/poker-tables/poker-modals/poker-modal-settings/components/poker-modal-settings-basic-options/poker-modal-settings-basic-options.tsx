import React, { useRef } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, Switch } from '@components'
import { ScrollView } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../../models/poker-tables/poker-table-view'
import { styles } from './poker-modal-settings-basic-options.styles'

interface PokerModalSettingsBasicOptionsProps {
  activeTable: PokerTableView,
  settingOptions: any
}

const RenderListItem = ({ item, index, activeTable, settingOptions }) => {
  const switchRefs = useRef([]).current

  const store = useStores()

  const isSelected = index === 1 ? activeTable?.isStackBB : item.isSelected

  const setValue = (index: number, value: boolean) => {
    if (index === 1) {
      const isSelected = store.PokerTables.activeTable.isStackBB
      store.PokerTables.formatBalance()
      switchRefs[index].setValue(!isSelected)
    } else {
      settingOptions[index].isSelected = value
      switchRefs[index].setValue(value)
    }
  }

  return (
    <>
      <CustomTouchableOpacity
        style={styles.ItemContainer}
        activeOpacity={1}
        disabled={item.isDisabled}
        onPress={() => setValue(index, !settingOptions[index].isSelected) }
      >
        <CustomText style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</CustomText>
        <Switch
          disabled={true}
          ref={ref => { switchRefs[index] = ref }}
          style={styles.SwitchStyle}
          value={isSelected}
        />
      </CustomTouchableOpacity>
      {!!item.desc && <CustomText style={[styles.ItemDesc, item.isDisabled]}>{item.desc}</CustomText>}
    </>
  )
}

export const PokerModalSettingsBasicOptions = (props: PokerModalSettingsBasicOptionsProps) => {
  const { activeTable, settingOptions } = props
  return (
    <ScrollView>
      <View style={styles.ContentContainer}>
        {settingOptions?.map((setting: { title: string }, index: number) => (
          <RenderListItem key={setting.title} item={setting} index={index} activeTable={activeTable} settingOptions={settingOptions} />
        ))}
      </View>
    </ScrollView>
  )
}
