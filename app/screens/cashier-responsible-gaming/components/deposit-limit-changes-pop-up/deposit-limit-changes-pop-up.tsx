import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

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
      <Text style={styles.PopUpMessage}>You have made the following changes in deposit limit, please click on agree button to confirm the same.</Text>
      {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] && <View style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnHeader}>
          <Text style={styles.PopUpHeaderText}>Limit/Transaction</Text>
        </View>
        <View style={styles.PopUpTwoColumnHeader}>
          <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
        </View>
      </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <Text style={styles.PopUpHeaderText}>Limit/Day</Text>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
            </View>
          }
        </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <Text style={styles.PopUpHeaderText}>Limit/Week</Text>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
            </View>
          }
        </View>}
      {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
        <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <Text style={styles.PopUpHeaderText}>Limit/Month</Text>
          </View>
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
            <View style={styles.PopUpSecondColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
            </View>
          }
          {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
            <View style={styles.PopUpThirdColumnHeader}>
              <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
            </View>
          }
        </View>}
    </View>
  )
})
