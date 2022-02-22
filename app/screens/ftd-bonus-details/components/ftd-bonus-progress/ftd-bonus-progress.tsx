import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CustomImage, ProgressBar, Tooltip } from '@components'
import { addCommasToNumber, Device, images } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import { styles } from './ftd-bonus-progress-styles'
import { colors } from '@theme'
import { translate } from '@translate'

type Props = {
  totalEligible: number | undefined
  unlockedBonus: number | undefined
}

const customProps = {
  dropDownHeight: 59,
  dropDownWidth: 170,
}

export const FTDBonusProgress = (props: Props) => {
  const {totalEligible = 0, unlockedBonus  = 0} = props

  const [progress , setProgress] = useState(0)

  useEffect(()=>{
    if(totalEligible && unlockedBonus){
      const tempProgress = (100 * unlockedBonus)/ totalEligible
      setProgress(tempProgress)
    }
  }, [totalEligible, unlockedBonus])

  const renderPopover = (renderText: string) => {
    return(
      <View>
        <Text style={styles.PopoverContent}>{renderText}</Text>
      </View>
    )
  }


  const LockedUnlockedStats = () => (
    <View style={styles.LockedUnlockedContainer}>
      <View style={styles.UnlockedContainer}>
        <Text style={styles.UnlockedText}>
          ₹ {addCommasToNumber(Math.floor(unlockedBonus))}
        </Text>
        <View style={styles.UnlockedTitleContainer}>
          <Text style={styles.UnlockedTitle}>
            Released Bonus
          </Text>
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
            <CustomImage style={styles.InfoIconImage} source={images['image_info']} />
          </Tooltip>

        </View>
      </View>
      <View style={styles.TotalEligibleContainer}>
        <Text style={styles.UnlockedText}>
          ₹ {addCommasToNumber(Math.floor(totalEligible))}
        </Text>
        <View style={styles.UnlockedTitleContainer}>
          <Text style={styles.UnlockedTitle}>
            Total Available Bonus
          </Text>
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
            <CustomImage style={styles.InfoIconImage} source={images['image_info']} />
          </Tooltip>
        </View>
      </View>
    </View>
  )

  const ProgressView = () => (
    <View style={styles.ProgressViewContainer}>
      <ProgressBar
        width={Device.screenWidth - 64}
        progress={progress || 0}
        progressStyle={styles.ProgressBar} />
      <View style={styles.ProgressTitleContainer}>
        <Text style={styles.ProgressTitle}>
          {`${progress.toFixed(0)} % unlocked`}
        </Text>
        <Text style={styles.ProgressTitle}>
          100%
        </Text>
      </View>
    </View>
  )

  return(
    <View >
      <LockedUnlockedStats />
      <ProgressView />
    </View>
  )
}
