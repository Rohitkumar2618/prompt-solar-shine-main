

// import React from 'react';

// const Marquee = ({ imagesUrls }) => {
//     return (
//         <div className="w-full overflow-hidden py-8">
//             <div className="flex gap-20 animate-marquee whitespace-nowrap">

//                 {/* original list */}
//                 {imagesUrls.map((url, index) => (
//                     <img
//                         key={`first-${index}`}
//                         src={url}
//                         className="w-[6vw] flex-shrink-0"
//                         alt="logo"
//                     />
//                 ))}

//                 {/* duplicate for infinite effect */}
//                 {imagesUrls.map((url, index) => (
//                     <img
//                         key={`second-${index}`}
//                         src={url}
//                         className="w-[6vw] flex-shrink-0"
//                         alt="logo"
//                     />
//                 ))}

//             </div>
//         </div>
//     );
// };

// export default Marquee;


import React from "react";

type MarqueeProps = {
  imagesUrls: string[];
};

const Marquee: React.FC<MarqueeProps> = ({ imagesUrls }) => {
  return (
    <div className="w-full overflow-hidden py-8">
      <div className="flex gap-20 animate-marquee whitespace-nowrap">

        {/* original list */}
        {imagesUrls.map((url, index) => (
          <img
            key={`first-${index}`}
            src={url}
            className="w-[6vw] flex-shrink-0"
            alt={`logo-${index}`}
          />
        ))}

        {/* duplicate for infinite loop */}
        {imagesUrls.map((url, index) => (
          <img
            key={`second-${index}`}
            src={url}
            className="w-[6vw] flex-shrink-0"
            alt={`logo-copy-${index}`}
          />
        ))}

      </div>
    </div>
  );
};

export default Marquee;