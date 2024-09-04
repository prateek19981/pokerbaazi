import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'
import { styles } from './game-cards-switch.styles'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { AudioPlayer, SoundType } from '@utils'
import { config } from '@config'
import { ErrorHandler } from '@services'
import { useStores } from '@models'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'

export type GameCardSwitchType = 'Suits' | 'Rank'
interface ITabs {
  key: GameCardSwitchType
  title: string
  style: any
  placeHolder: string
}
const TABS: ITabs[] = [
  { key: 'Suits', title: 'Suits', style: styles.SwitchTextSuit, placeHolder: '♥️' },
  { key: 'Rank', title: 'Rank', style: styles.SwitchText, placeHolder: 'A️' }
]

export interface GameCardsSwitchRef {
  getVisibility: () => boolean
  setVisibility: (value: boolean) => void
}

interface GameCardsSwitchProps {
  onPress: (value: GameCardSwitchType) => void
  table: PokerTableViewOFC
}

const GameCardsSwitchComponent = forwardRef((props: GameCardsSwitchProps, ref: ForwardedRef<GameCardsSwitchRef>) => {

  const { onPress, table } = props

  const [selectedTab, setSelectedTab] = useState<GameCardSwitchType>('Suits')
  const [visible, setVisible] = useState(false)

  const store = useStores()

  useImperativeHandle(ref, () => ({
    getVisibility: (): boolean => visible,
    setVisibility: (value: boolean): void => {
      if (value !== visible) {
        setVisible(value)
        setSelectedTab('Suits')
      }
    }
  }))

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      ErrorHandler.log(`Cannot play sound: ${err}`)
    }
  }, [table])

  const handleTabSelect = useCallback((tab: GameCardSwitchType) => {
    if (tab !== selectedTab) {
      setSelectedTab(tab)
      play('ofcSort')
      onPress?.(tab)
    }
  }, [selectedTab])

  if (!visible) {
    return <></>
  }

  return (
    <View style={styles.Container}>
      {TABS.map(tab => (
        <CustomTouchableOpacity key={tab.key} onPress={() => handleTabSelect(tab.key)} style={[styles.Box, tab.key === selectedTab && styles.SelectedBox]}>
          <CustomFastText style={tab.style}>{tab.placeHolder}</CustomFastText>
          <CustomFastText style={styles.Text}>{tab.title}</CustomFastText>
        </CustomTouchableOpacity>
      ))}
    </View>
  )
})

export const GameCardsSwitch = memo(GameCardsSwitchComponent)
