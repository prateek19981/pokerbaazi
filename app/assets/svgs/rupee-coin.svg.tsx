import * as React from "react"
import Svg, {
  SvgProps,
  Defs,
  G,
  Circle,
  Path,
  Text,
  TSpan,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: style */
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={20} height={21} {...props}>
    <Defs></Defs>
    <G transform="translate(-.511 .489)">
      <Circle
        cx={10}
        cy={10}
        r={10}
        style={{
          fill: "#ffd15c",
        }}
        transform="translate(.511 .511)"
      />
      <Circle
        cx={7.734}
        cy={7.734}
        r={7.734}
        className="b"
        transform="translate(2.52 2.52)"
      />
      <Path
        d="M10.056.691h.397v1.351h-.397zM10.056 18.463h.397v1.351h-.397zM7.178 1.175l.462 1.27-.373.135-.462-1.27zM13.242 17.924l.462 1.27-.373.135-.462-1.27zM4.268 2.665 5.136 3.7l-.304.255-.868-1.035zM15.649 16.519l.868 1.035-.304.255-.868-1.035zM2.003 5.285l1.17.675-.199.344-1.17-.675zM17.5 14.178l1.17.675-.199.344-1.17-.675zM.849 8.415l1.33.235-.068.39L.78 8.807zM18.359 11.456l1.33.235-.068.39-1.331-.234zM.779 11.702l1.33-.235.07.391-1.331.235zM18.286 8.657l1.33-.235.07.391-1.331.235zM1.804 14.875l1.17-.675.198.343-1.17.676zM17.297 5.982l1.17-.676.198.344-1.17.676zM3.964 17.585l.868-1.035.305.255-.869 1.035zM15.345 3.73l.868-1.035.305.255-.869 1.035zM6.805 19.196l.462-1.27.373.136-.462 1.27zM12.869 2.445l.462-1.27.373.136-.462 1.27z"
        className="b"
      />
      <Path
        d="M62.662 69.9a7.26 7.26 0 0 1 7.238-7.238 7.055 7.055 0 0 1 4.69 1.749 7.218 7.218 0 1 0-10.179 10.174 7.262 7.262 0 0 1-1.749-4.685Z"
        style={{
          fill: "#231f20",
          opacity: 0.1,
        }}
        transform="translate(-59.347 -59.347)"
      />
      <Text
        style={{
          fill: "#ffdb81",
          fontSize: 16,
          fontWeight: 500,
        }}
        transform="translate(6.511 -.489)"
      >
        <TSpan x={0} y={17}>
          {"\u20B9"}
        </TSpan>
      </Text>
    </G>
  </Svg>
)
export default SvgComponent
