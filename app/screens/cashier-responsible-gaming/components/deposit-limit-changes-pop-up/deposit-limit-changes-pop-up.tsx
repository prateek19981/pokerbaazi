import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText } from '@components'
import { DEPOSIT_LIMIT_KEYS, DEPOSIT_LIMIT_TYPES } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './deposit-limit-changes-pop-up.styles'

export const PopUpForDepositLimitChanges = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { editStore, originalStore } = store.ResponsibleGamingStore.DepositLimitStore

  return (
    <View style={styles.PopUpContent}>
      <CustomText style={styles.PopUpMessage}>You have made the following changes in deposit limit, please click on agree button to confirm the same.</CustomText>
      {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] && <View style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnHeader}>
          <CustomText style={styles.PopUpHeaderText}>Limit/Transaction</CustomText>
        </View>
        <View style={styles.PopUpTwoColumnHeader}>
          <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</CustomText>
        </View>
      </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <CustomText style={styles.PopUpHeaderText}>Limit/Day</CustomText>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</CustomText>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</CustomText>
            </View>
          }
        </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <CustomText style={styles.PopUpHeaderText}>Limit/Week</CustomText>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</CustomText>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</CustomText>
            </View>
          }
        </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <CustomText style={styles.PopUpHeaderText}>Limit/Month</CustomText>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</CustomText>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <CustomText style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</CustomText>
            </View>
          }
        </View>}
    </View>
  )
})
