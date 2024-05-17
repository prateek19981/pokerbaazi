import React from 'react'
import { View } from 'react-native'

import { CustomText, Icon } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './withdraw-transaction-status-breakup.styles'
import { WithdrawDropdownType } from '@constants'

import { SVGS } from '@assets'

type ViewStatusProps = {
  data: any
  transaction: any
}

export const WithdrawTransactionStatusBreakup = (props: ViewStatusProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { data, transaction } = props

  if (!data?.dropDownList) return null

  const status = transaction.status.trim().toUpperCase().replaceAll(/[ -]/g, '_')

  let dropdownDetailsType = WithdrawDropdownType.PENDING

  if ((status === 'FAILED' || status === 'REJECTED')) {
    dropdownDetailsType = WithdrawDropdownType.FAILED
  }

  const withdrawType = transaction.withdrawType === 'instant' ? 'Instant Withdrawal' : 'Standard Withdrawal'

  return (
    <View style={styles.ViewStatusInnerContainer}>
      {
        data.dropDownList.map((item, index) => {
          if (item.type && item.type !== dropdownDetailsType) {
            if (item.type === WithdrawDropdownType.SUCCESS && !transaction.isRefunded) {
              return null
            }
            if (item.type === WithdrawDropdownType.NORMAL && transaction.withdrawType !== 'normal') {
              return null
            }
          }

          return (
              <View key={`${transaction.transId}-${index}`} style={styles.ItemContainer}>
                {item.type === WithdrawDropdownType.NORMAL || item.type === WithdrawDropdownType.PENDING ? <SVGS.PendingIcon />
                  : item.type === WithdrawDropdownType.FAILED ? <Icon name={'header-cross-filled'} color = {colors.palette.redD5} size={16} />
                    : item.type === WithdrawDropdownType.SUCCESS && <SVGS.SuccessIcon />
                }

                <View style={styles.LabelTextContainer}>
                  <CustomText style={item.active ? styles.LabelTextActive : styles.LabelText}>
                    {item.label}
                  </CustomText>
                  <CustomText style={styles.SubLabelText}>
                    {item.subLabel?.replace('__WITHDRAWAL_TYPE__', withdrawType) || ''}
                  </CustomText>
                </View>
              </View>
          )
        })
      }
    </View>
  )
}
