import React, { memo } from 'react'
import { CustomPressable, CustomText, CustomView } from '@components'
import { styles } from './poker-tv-series-header.styles'

interface PokerTvSeriesHeaderProps {
  title: string
  activeList: 'videos' | 'shorts'
  onButtonPress: FunctionType
  showButtons: boolean
  tab: 'PokerTvMain' | 'Learn'
}

const SeriesButtons = [
  {
    id: 'videos',
    label: 'Videos',
    placement: 'left',
  },
  {
    id: 'shorts',
    label: 'Bytes',
    placement: 'right',
  },
]

const SeriesButton = ({ id, label, placement, selected, onPress }) => {
  return (
    <CustomPressable
      onPress={() => onPress(id)}
      style={[styles.Button, placement === 'left' ? styles.LeftButton : styles.RightButton, selected && styles.ActiveButton]}
    >
      <CustomText style={[styles.ButtonText, selected && styles.ActiveLabel]}>{label}</CustomText>
    </CustomPressable>
  )
}

export const SeriesHeader = (props: PokerTvSeriesHeaderProps) => {
  const { title, activeList, onButtonPress, showButtons = false, tab } = props
  return (
    <CustomView style={styles.SeriesHeader}>
      <CustomView style={styles.TitleContainer}>
        <CustomText testID={`${tab}-${title}`} numberOfLines={1} ellipsizeMode="tail" style={styles.Title}>
          {title}
        </CustomText>
        {!!showButtons && (
          <CustomView style={styles.ButtonsContainer}>
            {SeriesButtons?.map((button) => (
              <SeriesButton
                key={button.id}
                placement={button.placement}
                label={button.label}
                id={button.id}
                selected={button.id === activeList}
                onPress={onButtonPress}
              />
            ))}
          </CustomView>
        )}
      </CustomView>
    </CustomView>
  )
}

export const PokerTvSeriesHeader = memo(SeriesHeader)
