import React, { memo } from 'react'
import { ShowdownProgressProps } from './showdown-progress.props'
import { CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { styles } from './showdown-progress.styles'
import { View } from 'react-native'
import { colors } from '@theme'
import { ShowdownStats } from '../showdown-stats'
import { useStores } from '@models'

export const ShowdownProgress = memo((props: ShowdownProgressProps) => {

  const { wsd, wtsd, onInfoIconPress, onPressWhatAreStats } = props

  const store = useStores()
  const { myCareerConfig } = store.AppStaticConfigStore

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
      {
        (myCareerConfig?.showWhatAreStats && myCareerConfig?.whatAreStatsLink && myCareerConfig?.whatAreStatsText)
          ? <CustomTouchableOpacity onPress={onPressWhatAreStats} style={styles.WhatAreStats}>
            <View style={styles.WhatAreStatsPlayContainer}>
              <Icon name='media-play' size={8} color={colors.palette.white} />
            </View>
            <CustomFastText style={styles.WhatAreStatsText}>{myCareerConfig?.whatAreStatsText}</CustomFastText>
            <Icon name='ios-arrow-forward' size={15} color={colors.palette.grey9A} />
          </CustomTouchableOpacity>
          : null
      }
    </View>
  )
})
