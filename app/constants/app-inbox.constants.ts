import { Device } from "@utils"

export const IMAGE_ASPECT_RATIO = 3 / 8

export enum APP_INBOX_MESSAGE_TYPE {
    CAROUSEL_IMAGE = 'carousel-image',
    CAROUSEL = 'carousel',
    SIMPLE = 'simple',
    MESSAGE_ICON = 'message-icon'
}

export enum CAROUSEL_HEIGHT {
    'carousel' = (Device.screenWidth - 32) * IMAGE_ASPECT_RATIO + 67, // IMAGE_HEIGHT + PADDING_VERTICAL * 2 + LINE_HEIGHT_TITLE + LINE_HEIGHT_MESSAGE * NO OF LINES - HEIGHT OFFSET
    'carousel-image' = (Device.screenWidth - 32) * IMAGE_ASPECT_RATIO - 18, // IMAGE_HEIGHT - HEIGHT OFFSET
}

export enum TAG {
    PROMOTIONS = 'promotions',
    MY_INBOX = 'my_inbox',
    UPDATES = 'updates',
}

export enum DATE_GROUP {
    TODAY = 'Today',
    YESTERDAY = 'Yesterday',
    OLDER = 'Older',
}

export enum AI_TOP_TAB_LABEL {
    PROMOTIONS = 'Promotions',
    MY_INBOX = 'My Inbox',
    UPDATES = 'Updates'
}

export enum AI_TOP_TAB_NAMES {
    PROMOTIONS = 'AppInboxPromotions',
    MY_INBOX = 'AppInboxMyInbox',
    UPDATES = 'AppInboxUpdates'
}

export const MAX_UNREAD_COUNT_FOR_TABS = 5
export const MAX_UNREAD_COUNT_FOR_BELL = 9
