import * as React from "react";

const HomeIcon = ({isActive }: {isActive:boolean}) => (
  <>{isActive ?
     <svg
    xmlns="http://www.w3.org/2000/svg"
   
    fill="none"
    viewBox="0 0 31 31"
  >
    <g fill="#fff" clipPath="url(#clip0_6018_33)">
      <path d="M15.5 18.083a3.875 3.875 0 0 0-3.875 3.875v9.075h7.75v-9.075a3.875 3.875 0 0 0-3.875-3.875"></path>
      <path d="M17.228 1.076a2.584 2.584 0 0 0-3.456 0L0 13.471v13.433a4.133 4.133 0 0 0 4.133 4.134h4.909v-9.08a6.458 6.458 0 1 1 12.916 0v9.076h4.909A4.133 4.133 0 0 0 31 26.9V13.467z"></path>
    </g>
    <defs>
      <clipPath id="clip0_6018_33">
        <path fill="#fff" d="M0 0h31v31H0z"></path>
      </clipPath>
    </defs>
  </svg>
    :
    <svg
    xmlns="http://www.w3.org/2000/svg"
   
    fill="none"
    viewBox="0 0 31 31"
  >
    <g clipPath="url(#clip0_6019_298)">
      <path
        fill="#fff"
        d="M17.228 1.076a2.584 2.584 0 0 0-3.456 0L0 13.471v13.433a4.133 4.133 0 0 0 4.133 4.134h22.734A4.134 4.134 0 0 0 31 26.904V13.471zm2.147 27.375h-7.75v-6.492a3.875 3.875 0 0 1 7.75 0zm9.042-1.55a1.55 1.55 0 0 1-1.55 1.55h-4.909v-6.492a6.458 6.458 0 1 0-12.916 0v6.492H4.133a1.55 1.55 0 0 1-1.55-1.55V14.62L15.5 2.996 28.417 14.62z"
      ></path>
    </g>
    <defs>
      <clipPath id="clip0_6019_298">
        <path fill="#fff" d="M0 0h31v31H0z"></path>
      </clipPath>
    </defs>
  </svg>
  }</>
);

export default HomeIcon;
