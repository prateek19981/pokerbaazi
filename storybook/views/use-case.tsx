import React, { JSX } from 'react'
import { TextStyle, View, ViewStyle } from 'react-native'

import { CustomText } from '@components'

const Root: ViewStyle = {
  backgroundColor: '#eee',
  borderTopColor: '#e6e6e6',
  borderTopWidth: 1,
  borderBottomColor: '#e6e6e6',
  borderBottomWidth: 1
}

const Title: TextStyle = {
  fontWeight: '600',
  color: '#3d3d3d',
  textAlign: 'center'
}

const TitleWrapper: ViewStyle = {
  paddingTop: 2
}

const UseCaseWrapper: ViewStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  paddingTop: 8,
  flexDirection: 'row',
  justifyContent: 'center'
}

const UseCaseText: TextStyle = {
  fontSize: 10,
  color: '#666',
  paddingHorizontal: 4,
  paddingBottom: 2
}

const Usage: TextStyle = {
  color: '#666',
  fontSize: 10,
  paddingTop: 0
}

const Header: ViewStyle = {
  paddingTop: 20,
  paddingBottom: 10,
  paddingHorizontal: 10,
  borderBottomColor: '#e6e6e6',
  borderBottomWidth: 1
}

const Component: ViewStyle = {
  backgroundColor: '#fff'
}

export interface UseCaseProps {
  text?: string

  usage?: string

  children?: React.ReactNode

  style?: ViewStyle

  containerStyle?: ViewStyle

  noPad?: boolean

  noBackground?: boolean
}

export const UseCase = (props: UseCaseProps): JSX.Element => {
  const style = {
    ...Component,
    ...{ padding: props.noPad ? 0 : 10 },
    ...{ paddingHorizontal: props.noPad ? 0 : 30 },
    ...{ paddingVertical: props.noPad ? 0 : 32 },
    ...{ backgroundColor: props.noBackground ? 'rgba(0,0,0,0)' : Component.backgroundColor },
    ...props.style
  } as ViewStyle

  return (
    <View style={[Root, props.containerStyle]}>
      {props.text
        ? (
          <View style={Header}>
            <View style={UseCaseWrapper}>
              <CustomText style={UseCaseText}>Use Case</CustomText>
            </View>
            <View style={TitleWrapper}>
              <CustomText style={Title}>{props.text}</CustomText>
            </View>
            {props.usage ? <CustomText style={Usage}>{props.usage}</CustomText> : null}
          </View>
        )
        : null}
      <View style={style}>{props.children}</View>
    </View>
  )
}
