import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={34}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M6.27 33 1 27.722V6.495l5.346-5.493h20.978l5.338 5.456v21.227L27.354 33H6.27Z"
    />
    <Path
      stroke="#fff"
      strokeWidth={0.1}
      d="M6.27 33 1 27.722V6.495l5.346-5.493h20.978l5.338 5.456v21.227L27.354 33H6.27Z"
    />
    <Path
      fill="#000"
      fillRule="evenodd"
      d="M27.287 6.385H6.374V27.62h5.205v-5.858L7.143 17.13l9.069-9.85v2.485l-5.768 6.757 5.728 5.886L16.175 33H6.272l-5.27-5.278V6.495l5.346-5.493h20.978l5.338 5.456v21.227L27.355 33h-9.822V22.407l5.726-5.886-5.768-6.757V7.28l9.067 9.85-4.436 4.633v5.858h5.204L27.29 6.385h-.002Zm-14.513 9.782a4.057 4.057 0 1 1 8.112 0 4.06 4.06 0 0 1-4.055 4.064 4.06 4.06 0 0 1-4.057-4.064Z"
      clipRule="evenodd"
    />
    <Path
      fill="#04A"
      fillRule="evenodd"
      stroke="#000"
      strokeWidth={0.1}
      d="M27.287 6.385H6.374V27.62h5.205v-5.857L7.143 17.13l9.069-9.85v2.485l-5.768 6.757 5.728 5.884.003 10.592H6.272l-5.27-5.278V6.493L6.348 1h20.978l5.338 5.456v21.227l-5.309 5.315h-9.822V22.406l5.726-5.884-5.768-6.757V7.28l9.067 9.85-4.436 4.633v5.857h5.204L27.29 6.386h-.002Zm-14.513 9.783a4.057 4.057 0 1 1 8.112 0 4.062 4.062 0 0 1-4.055 4.064 4.06 4.06 0 0 1-4.057-4.064Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
