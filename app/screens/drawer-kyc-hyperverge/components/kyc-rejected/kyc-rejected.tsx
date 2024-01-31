import React from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomView, CustomScrollView, CustomButton } from '@components'
import { deeplinkNavigate, images, REDIRECTION_TYPE } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-rejected.styles'
import { useStores } from '@models'

interface KycFailedProps {
  setIsKycFailed: FunctionType
  setIsEnteredInRejectedFlow: FunctionType
}

export const KycRejected: React.FunctionComponent<KycFailedProps> = observer((props) => {
  const store = useStores()
  const { kycDocDetails = {}, kycActiveWorkflow } = store.UserStore
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { setIsKycFailed, setIsEnteredInRejectedFlow } = props
  const navigation = useNavigation()

  const getErrorArray = () => {
    const docsKeys = Object.keys(kycDocDetails)
    return docsKeys.reduce((ac, current: string) => {
      const docsTypeMap = {
        address: 'Address',
        pan: 'PAN',
        selfie: 'Selfie',
      }
      if (['rejected'].includes(kycDocDetails[current].status)) {
        return [
          ...ac,
          {
            title: `${docsTypeMap[current]} Verification Failed`,
            detail: kycDocDetails[current].docComment,
          },
        ]
      }
      return ac
    }, [])
  }
  const errorArray = getErrorArray()
  return (
    <CustomScrollView contentContainerStyle={styles.KycFailed}>
      <CustomImage source={images['image_kyc_failed_icon']} style={styles.ImageStyle} />
      <CustomText style={styles.KycFailedHeaderTitle}>KYC Verification Failed!</CustomText>

      {errorArray.map((el, index) => (
        <CustomView style={styles.KycFailedBox} key={index}>
          <CustomText style={styles.KycFailedTitle}>{el.title}</CustomText>
          <CustomText style={styles.KycFailedSubtitle}>{el.detail}</CustomText>
        </CustomView>
      ))}

      {kycActiveWorkflow ? (
        <>
          <CustomButton
            title="Retry KYC"
            type="solid"
            style={styles.ProceedButton}
            titleStyle={styles.ProceedButtonText}
            onPress={() => {
              setIsEnteredInRejectedFlow(true)
              setIsKycFailed(false)
            }}
          />
          <CustomButton
            title="Contact Us"
            type="solid"
            style={styles.ContactButton}
            titleStyle={styles.ContactButtonText}
            onPress={() => {
              deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
            }}
          />
        </>
      ) : null}
    </CustomScrollView>
  )
})
