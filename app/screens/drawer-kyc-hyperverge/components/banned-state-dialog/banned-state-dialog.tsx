import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './banned-state-dialog.styles'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'

interface BannedStateDialogProps {
  isVisible: boolean
  isHardBannedState: boolean
  onClose: FunctionType
}
export const BannedStateDialog: React.FunctionComponent<BannedStateDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onClose: onModalHide } = props

  const navigation = useNavigation()

  return (
    <SwipeModal
      tag={'BannedStateDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      // onModalClosing={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Row}>
          <CustomImage source={getImage('image_kyc_banned_state_icon')} style={styles.UnableToFetchIcon} />
          <CustomText style={styles.InfoHeading}>{`Before we can deal you in...`}</CustomText>
        </CustomView>
        <CustomText style={styles.InfoDetailText}>
          {`We'd request you to read the details on the next page and proceed as you prefer accordingly.\n\nAs per Govt. policy, online poker is restricted in your state.`}
        </CustomText>

        <CustomView style={styles.Row}>
          <CustomTouchableOpacity
            onPress={() =>
              navigation.navigate('BrowserView', {
                uri: config.LEGALITY,
                title: 'Policy',
                headerColor: colors.palette.blue04,
              })
            }
            style={styles.ManuallyButton}
          >
            <CustomText style={styles.ManuallyButtonText}>{'Read Policy'}</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onModalHide} style={styles.RetryButton}>
            <CustomText style={styles.RetryButtonText}>{'Continue'}</CustomText>
            <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
