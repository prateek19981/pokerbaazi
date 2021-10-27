import React from 'react'
import { Text, View } from 'react-native'
import { styles } from './kyc-header.styles'
import { CardView, CustomImage } from '@components'
import { images } from '@utils'
import { KycScreenComponentKey, KycDocStatus } from '../../kyc-constants'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface KycHeaderProps {
  activeIndex: number
  onPress: (headerInfo: any) => void
}

const HeaderStaticData = {
  [KycScreenComponentKey.PAN]: { icon: 'image_kyc_header_pan_icon', text: ['PAN', 'Card'] },
  [KycScreenComponentKey.ADDRESS]: { icon: 'image_kyc_header_address_icon', text: ['Address', 'Proof'] },
  [KycScreenComponentKey.BANK]: { icon: 'image_kyc_header_bank_icon', text: ['Bank', 'Account'] }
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

const getCards = (props, storeData) => {
  const { kycInfo, kycConfig } = storeData
  const { activeIndex = 0, onPress } = props
  const headerData = []
  Object.entries(kycConfig).map(([key, config]) => {
    headerData[config?.orderIndex || 0] = { ...HeaderStaticData[key], ...kycInfo[key] }
    return true
  })
  const cards = []
  headerData.map((headerCard, index) => {
    if (index > 0) cards.push(<Text key={`space-card-${index}`} numberOfLines={1} style={styles.Divider} >--</Text>)
    const { backgroundColor, text } = getStatusInfo(headerCard.documentStatus)
    cards.push(
      <View key={`header-card-${index}`} style={styles.CardContainer}>
        <CardView
          style={[
            styles.Card, {
              shadowOpacity: index === activeIndex ? 0.2 : 0.0,
              elevation: index === activeIndex ? 4 : 2,
              opacity: headerCard.isDisabled ? 0.5 : 1
            }
          ]}
          onPress={() => onPress({ index })}
          isTouchable={true}
        >
          <View style={styles.IconContainer}>
            <CustomImage style={styles.Icon} source={images[headerCard.icon]}/>
            <View>
              <Text style={styles.TabTextMedium}>{headerCard.text[0]}</Text>
              <Text style={styles.TabTextLight}>{headerCard.text[1]}</Text>
            </View>
          </View>
          <View style={[styles.StatusTextContainer, { backgroundColor }]}>
            <Text style={styles.StatusText}>{text}</Text>
          </View>
        </CardView>
      </View>
    )
    return true
  })
  return cards
}

export const KycHeader: React.FunctionComponent<KycHeaderProps> = observer((props) => {
  const store = useStores()
  const { kycInfo } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  return (
    <View style={styles.Container}>
      {getCards(props, { kycInfo, kycConfig })}
    </View>
  )
})
