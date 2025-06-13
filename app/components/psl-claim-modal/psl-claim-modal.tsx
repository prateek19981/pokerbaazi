import React, { FC, useState } from 'react'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { styles } from './psl-claim-modal.styles'
import { getImage } from '@assets'
import { ActivityIndicator } from 'react-native'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface PSLClaimModalProps {
  onSuccess: () => Promise<void> | void
}

export const PSLClaimModal: FC<PSLClaimModalProps> = ({ onSuccess }) => {
  const store = useStores()
  const [loading, setLoading] = useState(false)
  const { title, description, buttonText, disclaimer } = store.AppStaticConfigStore.pslConfig?.claimSheet ?? {}

  const onClaimTicket = async (): Promise<void> => {
    setLoading(true)
    const isSuccess = await store.PSLStore?.claimTicket()
    if (isSuccess) {
      trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
        button_name: 'primary_claim'
      })
      await onSuccess()
    }
    setLoading(false)
  }

  return (
    <CustomView style={styles.ToastContainer}>
      <CustomView style={styles.ItemContainer}>
        <CustomImage style={styles.TicketImage} source={getImage('psl_claim_modal_ticket')} />
        <CustomImageBackground source={getImage('psl_claim_bg_image')} style={styles.BgImageStyle}>
          <CustomImage style={styles.PillarImage} source={getImage('psl_pillar')} />
          <CustomImage style={styles.SeasonImage} source={getImage('psl_claim_season')} />
          <CustomImage style={styles.PSLTextImage} source={getImage('psl_gradient_title')} resizeMode="contain" />
          <CustomView style={styles.DialogView}>
            <CustomText style={styles.Title}>{title}</CustomText>
            <CustomText style={styles.Desc}>{description}</CustomText>
            <CustomView style={styles.DisclaimerView}>
              <CustomText style={styles.DisclaimerText}>{disclaimer}</CustomText>
            </CustomView>
            <CustomPressable onPress={onClaimTicket} style={styles.Button}>
              {loading ? (
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              ) : (
                <CustomText style={styles.ButtonText}>{buttonText}</CustomText>
              )}
            </CustomPressable>
          </CustomView>
        </CustomImageBackground>
      </CustomView>
    </CustomView>
  )
}
