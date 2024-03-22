import React, { memo } from 'react'
import { CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { styles } from './showdown-progress.styles'
import { View } from 'react-native'
import { colors } from '@theme'
import { ShowdownStats } from '../showdown-stats/showdown-stats'

interface ShowdownProgressProps {
  wtsd: number
  wsd: number
  onInfoIconPress: FunctionType
}

export const ShowdownProgress = memo((props: ShowdownProgressProps) => {

  const { wsd, wtsd, onInfoIconPress } = props

  return (
    <View style={styles.ProgressBarContainer}>
      <ShowdownStats wsd={wsd} wtsd={wtsd} />
      <View style={styles.ShowDownProgressContainer}>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WTSD') }}>
          <Icon name={'info-icon-big'} color={colors.palette.yellow42} size={10} />
          <CustomFastText style={styles.OrangeProgressBarText}>WTSD</CustomFastText>
          <CustomFastText style={styles.OrangePercentageText}>{`${wtsd}%`}</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WSD') }}>
          <Icon name={'info-icon-big'} color={colors.palette.blueE3} size={10} />
          <CustomFastText style={styles.BlueProgressBarText}>WSD</CustomFastText>
          <CustomFastText style={styles.BluePercentageText}>{`${wsd}%`}</CustomFastText>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
})
