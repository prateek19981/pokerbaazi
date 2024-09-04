import React, { JSX } from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomText } from '@components'

import styles from './box.styles'

export interface BoxProps {
  style?: ViewStyle | ViewStyle[]
  header?: JSX.Element
  headerLeft?: JSX.Element
  headerRight?: JSX.Element
  title?: string | JSX.Element
  subTitle?: string | JSX.Element
  children?: JSX.Element
}

const isElement = (element?: JSX.Element | string): boolean => React.isValidElement(element)

export const BoxHeader = ({ title, subTitle, headerLeft, headerRight }: BoxProps): JSX.Element => (
  <View style={styles.Header}>
    {
      headerLeft || (
        <View style={styles.HeaderLeft}>
          { isElement(title) ? title : (<CustomText style={styles.Title}>{title}</CustomText>)}
          { isElement(subTitle) ? subTitle : (<CustomText style={styles.SubTitle}>{subTitle}</CustomText>)}
        </View>
      )}
    {
      headerRight && (
        <View style={styles.HeaderRight}>
          {headerRight}
        </View>
      )}
  </View>
)
export const BoxBody = ({ header, children }: BoxProps): JSX.Element => (
  <View style={[styles.Body, header !== null && styles.HR]}>{ children }</View>
)

export const Box = (props: BoxProps): JSX.Element => (
  <View style={styles.Container}>
    { props.header && (isElement(props.header) || (props.header !== null && (<BoxHeader {...props} />))) }
    { props.children && (<BoxBody {...props}/>) }
  </View>
)
