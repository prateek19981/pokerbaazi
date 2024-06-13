import React, { useRef } from 'react'
import { CardView } from '@components'
import { CashierBalanceItem } from '../cashier-balance-item/cashier-balance-item'
import { getBonusText, getTitle } from '../../constants'
import { translate } from '@translate'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { DIALOG_STATE, SnackbarStatus } from '@constants'
import { makeStyles } from './pending-bonus-section.styles'
import { useNavigation } from '@react-navigation/native'

export const PendingBonusSection = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const { pendingBonuses } = store.CashierStore

  const openDialog = useRef((header: string, message: string, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    const dynamicValues = {
      header: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
    }
    store.ToasterStore.showDialog({ status, header, message, note, buttons, dynamicValues })
  }).current

  const onPendingBonusInfoIconPress = useRef((bonusType: string) => {
    const { header, message } = getBonusText(bonusType)
    if (header && message) openDialog(header, message)
  }).current

  const onBonusItemClaimPress = useRef((bonusItem: any) => {
    const { releaseDocument, aadharDigilockerUrl, releaseMessage, bonusType, digiLockerUrlError } = bonusItem
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      const { header } = getBonusText(bonusType)
      if (header) {
        store.ToasterStore.showDialog(
          {
            status: DIALOG_STATE.REQUESTED,
            header: translate(header),
            message: releaseMessage,
            note: null,
            buttons: [],
          },
          {
            translate: false,
          },
        )
      }
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }).current

  if (!pendingBonuses.length) return null

  return (
    <>
      {pendingBonuses.map((bonusItem: any, index: number) => {
        if (bonusItem.amount) {
          return (
            <CardView style={styles.BonusCardView} key={`${bonusItem.title}-${index}`}>
              <CashierBalanceItem
                title={getTitle(bonusItem.bonusType)}
                actionButtonLabel={translate('cashier.claim')}
                value={`\u20B9${bonusItem.amount}`}
                icon={'ic_ftd-Bonus'}
                isRealMoney={false}
                onInfoIconPress={() => {
                  onPendingBonusInfoIconPress(bonusItem.bonusType)
                }}
                onActionButtonPress={() => onBonusItemClaimPress(bonusItem)}
                expiryText={translate('cashier.expiryMessage').replace('__DAYS__', bonusItem.expiryDays)}
                note={translate('cashier.panVerificationRequired').replace('__DOC__', (bonusItem.releaseDocument || 'KYC').toUpperCase())}
              />
            </CardView>
          )
        } else {
          return null
        }
      })}
    </>
  )
})
