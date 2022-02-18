import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CustomImage, ProgressBar } from '@components'
import { addCommasToNumber, Device, images } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import { styles } from './ftd-bonus-progress-styles'

type Props = {
  totalEligible: number | undefined
  unlockedBonus: number | undefined
}

export const FTDBonusProgress = (props: Props) => {
  const { totalEligible = 0, unlockedBonus = 0 } = props
  const store = useStores()

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (totalEligible && unlockedBonus) {
      const tempProgress = (100 * unlockedBonus) / totalEligible
      setProgress(tempProgress)
    }
  }, [totalEligible, unlockedBonus])

  const handleUnlockedOnPress = useRef(() => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.UPDATED,
      message: 'ftdBonus.unlocked',
    })
  }).current

  const handleTotalClaimedOnPress = useRef(() => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.UPDATED,
      message: 'ftdBonus.totalClaimed',
    })
  }).current

  const LockedUnlockedStats = () => (
    <View style={styles.LockedUnlockedContainer}>
      <View style={styles.UnlockedContainer}>
        <Text style={styles.UnlockedText}>
          ₹ {addCommasToNumber(unlockedBonus)}
        </Text>
        <View style={styles.UnlockedTitleContainer}>
          <Text style={styles.UnlockedTitle}>
            Unlocked bonus
          </Text>
          <TouchableOpacity onPress={handleUnlockedOnPress} style={styles.InfoIconButton}>
            <CustomImage style={styles.InfoIconImage} source={images['image_info']} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.TotalEligibleContainer}>
        <Text style={styles.UnlockedText}>
          ₹ {addCommasToNumber(totalEligible)}
        </Text>
        <View style={styles.UnlockedTitleContainer}>
          <Text style={styles.UnlockedTitle}>
            Total eligible bonus
          </Text>
          <TouchableOpacity onPress={handleTotalClaimedOnPress} style={styles.InfoIconButton}>
            <CustomImage style={styles.InfoIconImage} source={images['image_info']} />
          </TouchableOpacity>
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

  return (
    <View >
      <LockedUnlockedStats />
      <ProgressView />
    </View>
  )
}
