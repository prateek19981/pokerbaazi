import * as React from "react"
import Svg, { SvgProps, Path, Rect } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={30}
    fill="none"
    {...props}
  >
    <Path d="M1 2.662a2 2 0 0 1 2-2h13.757a3 3 0 0 1 2.122.878l3.242 3.243A3 3 0 0 1 23 6.904v19.758a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-24Z" />
    <Path d="M18 .662v3a2 2 0 0 0 2 2h3M4 11.662h11M4 14.662h3" />
    <Rect width={11} height={5} x={4} y={3.662} rx={1} />
    <Path d="M16.351 15.214a1 1 0 0 1 1.298 0l.33.281a1 1 0 0 0 .568.236l.432.034a1 1 0 0 1 .917.918l.035.431a1 1 0 0 0 .235.57l.281.329a1 1 0 0 1 0 1.297l-.28.33a1 1 0 0 0-.236.569l-.035.432a1 1 0 0 1-.917.917l-.432.034a1 1 0 0 0-.569.236l-.33.28a1 1 0 0 1-1.297 0l-.33-.28a1 1 0 0 0-.568-.236l-.432-.034a1 1 0 0 1-.917-.917l-.035-.432a1 1 0 0 0-.235-.57l-.281-.329a1 1 0 0 1 0-1.297l.28-.33a1 1 0 0 0 .236-.569l.035-.431a1 1 0 0 1 .917-.918l.432-.034a1 1 0 0 0 .569-.236l.33-.28Z" />
    <Path d="M15 21.662v4l2-1 2 1v-4" />
  </Svg>
)
export default SvgComponent
