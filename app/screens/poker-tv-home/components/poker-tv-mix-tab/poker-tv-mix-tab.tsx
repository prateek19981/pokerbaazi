import React, { memo } from 'react'
import { CustomPressable, CustomText, CustomView } from '@components'
import { styles } from './poker-tv-mix-tab.styles'

interface PokerTvSeriesHeaderProps {
  testID: string
  title: string
  activeList: 'videos' | 'shorts'
  onButtonPress: FunctionType
  showButtons: boolean
}

const seriesButtons = [
  {
    id: 'videos',
    label: 'Videos',
    placement: 'left'
  },
  {
    id: 'shorts',
    label: 'Bytes',
    placement: 'right'
  }
]

const SeriesButton = ({ id, testID, label, placement, selected, onPress }) => (
  <CustomPressable
    testID={testID}
    onPress={() => onPress(id)}
    style={[styles.Button, placement === 'left' ? styles.LeftButton : styles.RightButton, selected && styles.ActiveButton]}
  >
    <CustomText style={[styles.ButtonText, selected && styles.ActiveLabel]}>{label}</CustomText>
  </CustomPressable>
)

export const PokerTvMixTab = memo((props: PokerTvSeriesHeaderProps) => {
  const { activeList, onButtonPress, testID } = props
  return (
    <CustomView style={styles.SeriesHeader}>
      {seriesButtons?.map((button) => (
        <SeriesButton
          testID={`${testID}-${button.id}`}
          key={button.id}
          placement={button.placement}
          label={button.label}
          id={button.id}
          selected={button.id === activeList}
          onPress={onButtonPress}
        />
      ))}
    </CustomView>
  )
})
