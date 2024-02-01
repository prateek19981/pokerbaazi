export interface PokerTvVideoDetailsProps {
    route: {
        params:{
            sectionId: number
            subSeriesId: number
            video: Video
            sectionTitle: string
        }
    }
}

export interface TagsRowProps {
    tagsData: string[]
    onTagPress? : (tagItem: string) => void
}

export interface Video {
        description: string
        availableLang: 'both' | 'en' | 'hi' | ''
        hosting: string
        id: number
        percentageCompleted: number
        seriesId: number
        startingAt?: number // for live video
        subSeriesId: number
        tags: string[]
        thumbnailUrl: string
        title: string
        url: string
        videoDuration?: string
        videoDurationWatched: any
        youtubeId: string
}
