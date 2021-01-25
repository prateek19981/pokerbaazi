import StarIcon from './assets/star.svg'
import { images as loadImages } from '@utils'

const Desk = {

  classic: loadImages['image_desk_1'],
  modern: loadImages['image_desk_2'],
  futuristic: loadImages['image_desk_3'],
  retro: loadImages['image_desk_4'],

}

const Background = {

  classic: loadImages['image_background_1'],
  modern: loadImages['image_background_2'],
  futuristic: loadImages['image_background_3'],
  retro: loadImages['image_background_4'],

}

export const images = {
  StarIcon,
  Desk,
  Background
}
