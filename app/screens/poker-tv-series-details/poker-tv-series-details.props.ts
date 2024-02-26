export interface PokerTvSeriesDetailsProps {
    route: {
        params: CategoryItem
    }
}

export interface Video {
    description: string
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

export interface FilterRowProps {
    filterData: FilterItem[]
    subSeriesId: number
    onFilterPress : (filterItem: FilterItem) => void
}

export type FilterItem = {
    sectionId: number
    subSeriesId: number
    title: string
    description: string,
    filterTitle: string,
}
export type CategoryItem = {
    sectionId: number;
    subSeriesId: number;
    title: string;
    description: string;
}
