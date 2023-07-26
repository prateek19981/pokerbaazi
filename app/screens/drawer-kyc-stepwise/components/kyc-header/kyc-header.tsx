import React, { Fragment } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'

import { KycScreenComponentKey, KycDocStatus } from '@constants'

import { makeStyles } from './kyc-header.styles'
import { DocumentDirectoryPath } from 'react-native-fs'

interface KycHeaderProps {
  activeIndex: number
  onPress: (headerInfo: any) => void
}

const HeaderStaticData = {
  [KycScreenComponentKey.PAN]: { icon: 'image_kyc_header_pan_icon', text: ['PAN', 'Card'] },
  [KycScreenComponentKey.ADDRESS]: { icon: 'image_kyc_header_address_icon', text: ['Address', 'Proof'] },
  [KycScreenComponentKey.BANK]: { icon: 'image_kyc_header_bank_icon', text: ['Payment', 'Method'] }
}

const getStatusInfo = (status) => {
  switch (status) {
    case KycDocStatus.SUCCESS: return {
      backgroundColor: colors.palette.green22,
      text: 'verified'
    }
    case KycDocStatus.REJECTED: return {
      backgroundColor: colors.palette.redC5,
      text: 'failed'
    }
    case KycDocStatus.FAILED: return {
      backgroundColor: colors.palette.redC5,
      text: 'failed'
    }
    case KycDocStatus.PENDING: return {
      backgroundColor: colors.palette.goldFB,
      text: 'pending'
    }
    default: return {
      backgroundColor: colors.palette.greyC9,
      text: 'pending'
    }
  }
}

export const KycHeader: React.FunctionComponent<KycHeaderProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { kycInfo } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  const { activeIndex = 0, onPress } = props

  const headerData = []

  Object.keys(kycConfig).forEach((key) => {
    headerData[kycConfig[key]?.orderIndex || 0] = { ...HeaderStaticData[key], ...kycInfo[key] }
  })

  return (
    <View style={styles.Container}>
      {
        headerData.map((headerCard, index) => {
          /**
          * docStatus check for payment method
          */
          const docStatus = headerCard?.upiStatus === KycDocStatus.SUCCESS ? headerCard?.upiStatus : headerCard?.documentStatus

          const isPaymentVerified = headerCard.documentStatus === KycDocStatus.SUCCESS || headerCard.upiStatus === KycDocStatus.SUCCESS
          if (isPaymentVerified) {

          }
          const { backgroundColor, text } = getStatusInfo(docStatus)

          const cardStyle = {
            shadowOpacity: index === activeIndex ? 0.2 : 0.0,
            elevation: index === activeIndex ? 4 : 2,
            opacity: headerCard.isDisabled ? 0.5 : 1
          }

          return (
          <Fragment key={`header-key-${index}`}>
            {index ? (<CustomText numberOfLines={1} style={styles.Divider}>--</CustomText>) : null}
            <View style={styles.CardContainer}>
              <CardView
                style={[styles.Card, cardStyle]}
                onPress={() => onPress({ ...headerCard, index })}
                isTouchable={true}
               >
                <View style={styles.IconContainer}>
                  <CustomImage style={styles.Icon} source={images[headerCard.icon]}/>
                  <View>
                    <CustomText style={styles.TabTextMedium}>{headerCard.text[0]}</CustomText>
                    <CustomText style={styles.TabTextLight}>{headerCard.text[1]}</CustomText>
                  </View>
                </View>
                <View style={[styles.StatusTextContainer, { backgroundColor }]}>
                  <CustomText style={styles.StatusText}>{text}</CustomText>
                </View>
               </CardView>
            </View>
          </Fragment>
          )
        })
      }
    </View>
  )
})
