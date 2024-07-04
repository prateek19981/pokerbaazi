import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './shield-info-dialog.styles'
import { getImage } from '@assets'

interface ShieldInfoDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
}
export const ShieldInfoDialog: React.FunctionComponent<ShieldInfoDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide } = props

  return (
    <SwipeModal
      tag={'ShieldInfoDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ShieldInfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.ShieldInfoDetailsContainer}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.Row}>
          <CustomView style={styles.ShieldIconContainer}>
            <CustomImage source={getImage('image_kyc_shield_img')} style={styles.ShieldIcon} />
          </CustomView>
          <CustomView>
            <CustomText style={styles.ShieldInfoHeading}>{'Safe & Secure KYC Verification'}</CustomText>
            {/* <CustomText style={styles.ShieldInfoSubHeading}>{'We are the most secure poker platform'}</CustomText> */}
          </CustomView>
        </CustomView>
        <CustomView style={styles.ShieldInfoDetail}>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
            <CustomText style={styles.ShieldInfoDetailText}>
              <CustomText style={styles.ShieldInfoSubHeading}>{'Effective Identity Verification: '}</CustomText>
              {`Our tech capability authenticates user identification and creates a robust gaming environment.\n\n`}
            </CustomText>
          </CustomView>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
            <CustomText style={styles.ShieldInfoDetailText}>
              <CustomText style={styles.ShieldInfoSubHeading}>{`Enhanced Data Protection: `}</CustomText>
              {`We use strong encryption to safeguard user data & protect it against any form of external usage.`}
            </CustomText>
          </CustomView>
        </CustomView>
        <CustomTouchableOpacity onPress={onModalHide} style={styles.OkayButton}>
          <CustomText style={styles.OkayButtonText}>{'Okay'}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )
})
