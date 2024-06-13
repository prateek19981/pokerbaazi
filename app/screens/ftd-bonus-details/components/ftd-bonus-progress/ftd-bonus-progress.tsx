import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, ProgressBar, Tooltip } from '@components'
import { addCommasToNumber, Device, fixedToDecimal } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './ftd-bonus-progress-styles'
import { getImage } from '@assets'

type Props = {
  totalEligible: number | undefined
  unlockedBonus: number | undefined
}

const customProps = {
  dropDownHeight: 59,
  dropDownWidth: 170,
}

export const FTDBonusProgress = (props: Props) => {
  const { totalEligible = 0, unlockedBonus = 0 } = props

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (totalEligible && unlockedBonus) {
      const tempProgress = (100 * unlockedBonus) / totalEligible
      setProgress(tempProgress)
    }
  }, [totalEligible, unlockedBonus])

  const renderPopover = (renderText: string) => {
    return (
      <View>
        <CustomText style={styles.PopoverContent}>{renderText}</CustomText>
      </View>
    )
  }

  const LockedUnlockedStats = () => (
    <View style={styles.LockedUnlockedContainer}>
      <View style={styles.UnlockedContainer}>
        <CustomText style={styles.UnlockedText}>₹ {addCommasToNumber(fixedToDecimal(unlockedBonus, 2, true))}</CustomText>
        <View style={styles.UnlockedTitleContainer}>
          <CustomText style={styles.UnlockedTitle}>Released Bonus</CustomText>
          <Tooltip
            skipAndroidStatusBar={true}
            pointerColor={colors.palette.white}
            containerStyle={styles.DropDownContainer}
            backgroundColor={colors.palette.white}
            overlayColor={colors.palette.transparent}
            popover={renderPopover(translate('cashier.unlockedTooltipContent'))}
            height={customProps.dropDownHeight}
            width={customProps.dropDownWidth}
            toggleOnPress={true}
          >
            <CustomImage style={styles.InfoIconImage} source={getImage('image_info')} />
          </Tooltip>
        </View>
      </View>
      <View style={styles.TotalEligibleContainer}>
        <CustomText style={styles.UnlockedText}>₹ {addCommasToNumber(fixedToDecimal(totalEligible, 2, true))}</CustomText>
        <View style={styles.UnlockedTitleContainer}>
          <CustomText style={styles.UnlockedTitle}>Total Available Bonus</CustomText>
          <Tooltip
            skipAndroidStatusBar={true}
            pointerColor={colors.palette.white}
            containerStyle={styles.DropDownContainer}
            backgroundColor={colors.palette.white}
            overlayColor={colors.palette.transparent}
            popover={renderPopover(translate('cashier.availableBonusTooltipContent'))}
            height={customProps.dropDownHeight}
            width={customProps.dropDownWidth}
            toggleOnPress={true}
          >
            <CustomImage style={styles.InfoIconImage} source={getImage('image_info')} />
          </Tooltip>
        </View>
      </View>
    </View>
  )

  const ProgressView = () => (
    <View style={styles.ProgressViewContainer}>
      <ProgressBar width={Device.screenWidth - 64} progress={progress || 0} progressStyle={styles.ProgressBar} />
      <View style={styles.ProgressTitleContainer}>
        <CustomText style={styles.ProgressTitle}>{`${fixedToDecimal(progress, 2, true)} % released`}</CustomText>
        <CustomText style={styles.ProgressTitle}>100%</CustomText>
      </View>
    </View>
  )

  return (
    <View>
      <LockedUnlockedStats />
      <ProgressView />
    </View>
  )
}
