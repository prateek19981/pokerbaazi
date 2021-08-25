import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Alert, Animated, Easing, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
// import { Input } from '../rn-elements/rn-elements'
import trim from 'lodash/trim'
import isString from 'lodash/isString'
import { colors, fonts, Icon } from '@theme'
import { FeedsProps } from './feeds.props'
import { styles } from './feeds.styles'
import { Button, CustomImageBackground } from '@components'
import { Device } from '../../../utils/device'

export const Feeds: React.FunctionComponent<FeedsProps> = memo((props: FeedsProps) => {
  const {
    action = () => null,
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    tag,
    status = '',
    time,
    isDisable = true
  } = props

  return (
    <View>
      <TouchableOpacity activeOpacity={isDisable ? 1 : 0.6 } onPress={action} disabled={isDisable}>
        <CustomImageBackground
          style={styles.BGImage}
          resizeMode={'cover'}
          source={thumbnailSource}
        >
          <View style={styles.DetailContainer}>
            <View>
              <Text style={{ color: colors.palette.white }}>{broadcastDate}</Text>
              <Text style={{ color: colors.palette.white }}>{broadcastTime}</Text>
            </View>
            <>
              {(status === 'live' || status === 'complete') ? (<Text style={styles.LiveText}>{status === 'live' ? 'Live' : `${time}`}</Text>) : (<Button
                title='Set Remainder'
                type='outline'
                buttonStyle={styles.RemainderButton}
                titleStyle={styles.RemainderText}
                icon={<Icon name='header-notification'
                  size={12}
                  color='white'
                />}

                iconRight={false}
              />)}
            </>

          </View>
        </CustomImageBackground>
      </TouchableOpacity>
      <View style={styles.TitleContainer}>
        <Text style={styles.Title}>{title}</Text>
        <Text style={styles.Tag}>{tag}</Text>
      </View>
    </View>
  )
})
