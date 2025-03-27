import * as React from "react"
import Svg, {
  SvgProps,
  G,
  Path,
  Mask,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={34}
    fill="none"
    {...props}
  >
    <G>
      <Path
        fill="#2B2101"
        d="M26.41 5v14.086l-10.204 6.882L6 19.086V5h20.41Z"
      />
      <Path
        fill="#5B4500"
        stroke="url(#a)"
        d="m7.422 18.58-.22-.15V6.222H25.21v12.21l-.22.149-8.505 5.737-.28.189-.279-.189-8.504-5.737Zm8.784 6.785 9.705-6.545V5.5H6.5v13.32l9.705 6.545Z"
      />
      <Mask id="c" fill="#fff">
        <Path d="m8.552 17.781 7.654 5.162 7.654-5.162v-.796l-7.654 5.162-7.654-5.162v.796Z" />
      </Mask>
      <Path
        fill="url(#b)"
        d="m8.552 17.781-.559.83-.44-.298v-.532h1Zm7.654 5.162.56.829-.56.377-.559-.377.56-.83Zm7.654-5.162h1v.532l-.441.297-.56-.829Zm0-.796-.56-.829 1.56-1.051v1.88h-1Zm-7.654 5.162.56.829-.56.377-.559-.377.56-.83Zm-7.654-5.162h-1v-1.88l1.56 1.051-.56.83Zm.56-.033 7.653 5.162-1.118 1.658-7.654-5.162 1.118-1.658Zm6.535 5.162 7.654-5.162 1.118 1.658-7.654 5.162-1.118-1.658Zm7.213-4.333v-.796h2v.796h-2Zm1.559.033-7.654 5.162-1.118-1.658 7.654-5.162 1.118 1.658Zm-8.772 5.162-7.654-5.162 1.118-1.658 7.654 5.162-1.118 1.658Zm-6.095-5.99v.795h-2v-.796h2Z"
        mask="url(#c)"
      />
      <Path
        fill="#fff"
        d="M17.97 8.924V17h-1.512v-6.528l-1.8 1.092-.672-1.032 2.627-1.608h1.357Z"
      />
    </G>
    <Defs>
      <LinearGradient
        id="a"
        x1={10.028}
        x2={10.836}
        y1={7.481}
        y2={24.76}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5A3A00" />
        <Stop offset={0.213} stopColor="#966600" />
        <Stop offset={0.471} stopColor="#FFD600" />
        <Stop offset={1} stopColor="#5A3A00" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={11.572}
        x2={11.659}
        y1={17.69}
        y2={22.609}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5A3A00" />
        <Stop offset={0.213} stopColor="#966600" />
        <Stop offset={0.471} stopColor="#FFD600" />
        <Stop offset={1} stopColor="#5A3A00" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
