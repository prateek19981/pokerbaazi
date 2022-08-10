import {
  AccessibilityProps,
  FlexStyle,
  LayoutChangeEvent,
  // eslint-disable-next-line react-native/split-platform-components
  ShadowStyleIOS,
  StyleProp,
  TransformsStyle,
  ViewProps,
} from 'react-native'

import React from 'react'

export type ResizeMode = 'contain' | 'cover' | 'stretch' | 'center'
export type Priority = 'low' | 'normal' | 'high'
export type Cache = 'immutable' | 'web' | 'cacheOnly'

export type Source = {
  uri?: string
  headers?: { [key: string]: string }
  priority?: Priority
  cache?: Cache
}

export interface OnLoadEvent {
  nativeEvent: {
    width: number
    height: number
  }
}

export interface OnProgressEvent {
  nativeEvent: {
    loaded: number
    total: number
  }
}

export interface ImageStyle extends FlexStyle, TransformsStyle, ShadowStyleIOS {
  backfaceVisibility?: 'visible' | 'hidden'
  borderBottomLeftRadius?: number
  borderBottomRightRadius?: number
  backgroundColor?: string
  borderColor?: string
  borderWidth?: number
  borderRadius?: number
  borderTopLeftRadius?: number
  borderTopRightRadius?: number
  overlayColor?: string
  tintColor?: string
  opacity?: number
}

export interface CustomFastImageProps extends AccessibilityProps, ViewProps {

  ref?: React.Ref<any>

  source: Source | number
  resizeMode?: ResizeMode
  fallback?: boolean

  onLoadStart?(): void
  onProgress?(event: OnProgressEvent): void
  onLoad?(event: OnLoadEvent): void
  onError?(): void
  onLoadEnd?(): void

  /**
   * onLayout function
   *
   * Invoked on mount and layout changes with
   *
   * {nativeEvent: { layout: {x, y, width, height}}}.
   */
  onLayout?: (event: LayoutChangeEvent) => void

  /**
   *
   * Style
   */
  style?: StyleProp<ImageStyle>

  /**
   * TintColor
   *
   * If supplied, changes the color of all the non-transparent pixels to the given color.
   */

  tintColor?: number | string

  /**
   * A unique identifier for this element to be used in UI Automation testing scripts.
   */
  testID?: string

  /**
   * Render children within the image.
   */
  children?: React.ReactNode
}

export const resizeMode = {
  contain: 'contain',
  cover: 'cover',
  stretch: 'stretch',
  center: 'center',
} as const

export const priority = {
  low: 'low',
  normal: 'normal',
  high: 'high',
} as const

export const cacheControl = {
  immutable: 'immutable', // Ignore headers, use uri as cache key, fetch only if not in cache.
  web: 'web', // Respect http headers, no aggressive caching.
  cacheOnly: 'cacheOnly', // Only load from cache.
} as const

export interface FastImageStaticProperties {
  resizeMode: typeof resizeMode
  priority: typeof priority
  cacheControl: typeof cacheControl
  preload: (sources: Source[]) => void
  clearMemoryCache: () => Promise<void>
  clearDiskCache: () => Promise<void>
}
