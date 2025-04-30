import React from 'react'
import { CustomView, CustomText, CustomImage } from '@components'

import { styles } from './could-not-find-widget.styles'
import { observer } from 'mobx-react-lite'
import { getImage } from '@assets'

interface CouldNotFindWidgetProps {
  filter?: string
  text?: string
}

export const CouldNotFindWidget: React.FC<CouldNotFindWidgetProps> = observer((props) => {
  const { filter, text } = props

  return (
    <CustomView style={styles.ParentContainer}>
      <CustomView style={styles.Container}>
        <CustomView style={styles.ImageContainer}>
          <CustomImage source={getImage('modal_error_try_again')} style={styles.NoResultImage} />
        </CustomView>
        <CustomView style={styles.TextContainer}>
          <CustomText numberOfLines={2} style={styles.TextStyle}>{`Could not find any video in ${filter} for `}
            <CustomText style={styles.BoldTextStyle}>{`"${text}"`}</CustomText>
          </CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})