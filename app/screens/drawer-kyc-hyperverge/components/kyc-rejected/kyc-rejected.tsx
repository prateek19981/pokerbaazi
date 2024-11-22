import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomImage, CustomScrollView, CustomText, CustomView } from '@components'
import { deeplinkNavigate, REDIRECTION_TYPE } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-rejected.styles'
import { useStores } from '@models'
import { getImage } from '@assets'

interface KycFailedProps {
  setIsKycFailed: FunctionType
  setIsEnteredInRejectedFlow: FunctionType
}

export const KycRejected: React.FunctionComponent<KycFailedProps> = observer((props) => {
  const store = useStores()
  const { kycDocDetails = {}, kycActiveWorkflow, reKycStatus, reKycDocDetails, reKycWorkflow } = store.UserStore
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { setIsKycFailed, setIsEnteredInRejectedFlow } = props
  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails
  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow
  const getErrorArray = (): { title: string; detail: string }[] => {
    const docsKeys = Object.keys(docDetails)
    return docsKeys.reduce((ac, current: string) => {
      const docsTypeMap = {
        address: 'Address',
        pan: 'PAN',
        selfie: 'Selfie'
      }
      if (['rejected'].includes(docDetails[current].status)) {
        return [
          ...ac,
          {
            title: `${docsTypeMap[current]} Verification Failed`,
            detail: docDetails[current].docComment
          }
        ]
      }
      return ac
    }, [])
  }
  const errorArray = getErrorArray()
  return (
    <CustomScrollView contentContainerStyle={styles.KycFailed}>
      <CustomImage source={getImage('image_kyc_failed_icon')} style={styles.ImageStyle} />
      <CustomText style={styles.KycFailedHeaderTitle}>{`${reKycStatus ? 'Re-KYC' : 'KYC'} Verification Failed!`}</CustomText>

      {errorArray.map((el, index) => (
        <CustomView style={styles.KycFailedBox} key={index}>
          <CustomText style={styles.KycFailedTitle}>{el.title}</CustomText>
          <CustomText style={styles.KycFailedSubtitle}>{el.detail}</CustomText>
        </CustomView>
      ))}

      {workFlow
        ? (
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
              onPress={() => deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })}
            />
          </>
        )
        : null}
    </CustomScrollView>
  )
})
