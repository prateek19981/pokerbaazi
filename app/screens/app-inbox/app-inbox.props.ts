import { APP_INBOX_MESSAGE_TYPE, TAG } from '@constants'

export interface AICarouselItem {
  id: string
  tags: TAG[]
  type: APP_INBOX_MESSAGE_TYPE.CAROUSEL | APP_INBOX_MESSAGE_TYPE.CAROUSEL_IMAGE
  isRead: boolean
  dateEpoch: string
  mediaData: MediaDataItem[]
}

export interface MediaDataItem {
  mediaUrl: string
  messageText: string
  titleText: string
  hasUrl: boolean
  navigationLink: string
  date: string
}

export interface AIMessageItem {
  id: string
  tags: TAG[]
  type: APP_INBOX_MESSAGE_TYPE.MESSAGE_ICON | APP_INBOX_MESSAGE_TYPE.SIMPLE
  titleText: string
  messageText: string
  isRead: boolean
  mediaUrl: string
  iconUrl: string
  hasLink: boolean
  links: LinkItem[]
  hasUrl: boolean
  navigationLink: string
  date: string
  dateEpoch: string
}

export interface LinkItem {
  linkText: string
  deeplink: string
}

export interface AppInboxCarouselItemProps {
  inboxCarouselItem: {
    id: string
    tags: string[]
    type: APP_INBOX_MESSAGE_TYPE.CAROUSEL | APP_INBOX_MESSAGE_TYPE.CAROUSEL_IMAGE
    mediaData: MessageCarouselItem[]
    isRead: boolean
  }
}

export type MessageMediaProps = MessageMediaCarouselProps | MessageMediaSimpleProps

export interface MessageMediaCarouselProps {
  type: APP_INBOX_MESSAGE_TYPE.CAROUSEL | APP_INBOX_MESSAGE_TYPE.CAROUSEL_IMAGE
  isRead: boolean
  mediaData: MessageCarouselItem[]
  id: string
}

export interface MessageMediaSimpleProps {
  type: APP_INBOX_MESSAGE_TYPE.SIMPLE | APP_INBOX_MESSAGE_TYPE.MESSAGE_ICON
  mediaUrl: string
}

export interface MessageCarouselItem {
  mediaUrl: string
  titleText: string
  date: string
  messageText: string
  navigationLink: string
}

export interface AppInboxSimpleItemProps {
  inboxSimpleItem: {
    id: string
    tags: TAG[]
    type: APP_INBOX_MESSAGE_TYPE.MESSAGE_ICON | APP_INBOX_MESSAGE_TYPE.SIMPLE
    titleText: string
    messageText: string
    mediaUrl: string
    iconUrl: string
    hasLink: boolean
    links: { linkText: string; deeplink: string }[]
    hasUrl: boolean
    navigationLink: string
    date: string
    isRead: boolean
  }
}

export interface MessageLinkProps {
  id: string
  hasLink: boolean
  links: LinkItem[]
}
