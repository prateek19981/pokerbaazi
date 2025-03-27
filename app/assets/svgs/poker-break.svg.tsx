import * as React from "react";
import Svg, { SvgProps, Circle, Path, Defs, LinearGradient, Stop } from "react-native-svg";

const CustomIcon = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={72} height={72} viewBox="0 0 72 72" {...props}>
    <Circle opacity={0.2} cx={36} cy={36} r={36} fill="#F27618" />
    <Circle cx={36} cy={36} r={28.8} fill="url(#paint0_linear)" />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M36.0046 19.2031C45.2823 19.2031 52.8031 26.7265 52.8031 36.0046C52.8031 45.2827 45.2823 52.8061 36.0046 52.8061C26.7268 52.8061 19.2031 45.2838 19.2031 36.0046C19.2031 26.7268 26.7239 19.2031 36.0046 19.2031ZM34.1433 26.698V36.0042C34.1433 36.6917 34.5184 37.2907 35.0704 37.613L41.085 41.0888C41.9765 41.6037 43.1146 41.3013 43.6324 40.4113C44.1458 39.5213 43.842 38.3818 42.9534 37.8669L37.8633 34.9273V26.6978C37.8633 25.6709 37.0289 24.838 36.0049 24.838C34.9808 24.838 34.1433 25.671 34.1433 26.698ZM45.2437 26.7636C40.1404 21.6603 31.8638 21.6603 26.7609 26.7636C21.6576 31.8669 21.6576 40.1406 26.7609 45.2435C31.8642 50.3468 40.1408 50.3468 45.2437 45.2435C50.3471 40.1402 50.3471 31.8651 45.2437 26.7636Z"
      fill="white"
    />
    <Defs>
      <LinearGradient id="paint0_linear" x1={36} y1={7.199} x2={44.9966} y2={64.7992} gradientUnits="userSpaceOnUse">
        <Stop stopColor="#FB7428" />
        <Stop offset={1} stopColor="#FDAD7F" />
      </LinearGradient>
    </Defs>
  </Svg>
);

export default CustomIcon;
