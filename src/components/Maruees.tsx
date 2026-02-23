// import Marquee from './Marquee'

// const Maruees = () => {

//     const images = [
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275e12177716cb3f2ea_basf.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d27505e3a120466b87aa_singularity.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275c2fcf540272672ef_intenseeye.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d27518bb52e4d642644e_bcgp.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2756e8df24e52915c71_flowcode.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275e1d5aa08ccc379dd_ypo.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275909535ff431975cf_lavender.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d36963b956910ca67534_remind.svg",
//         "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2ce14e6c85b010c2e1e3c_Logo%20White%201.svg",
//     ]

//     return (
//         <div className='py-20 mt-32 bg-black'>
//             <Marquee imagesUrls={images} />
//         </div>
//     )
// }


// export default Maruees


import React from "react";
import Marquee from "./Marquee";

import logo1 from "../assets/logos/Adani-removebg-preview.png"
import logo2 from "../assets/logos/Avaada_Energy_Logo-removebg-preview.png"
import logo3 from "../assets/logos/Logo_2020-removebg-preview.png"
import logo4 from "../assets/logos/Prompt Logo0png copy (1).png"
import logo5 from "../assets/logos/Schneider-Electric-Logo-removebg-preview.png"
import logo6 from "../assets/logos/hhhf-removebg-preview.png"
import logo7 from "../assets/logos/polycab-removebg-preview.png"
import logo8 from "../assets/logos/renewsys-removebg-preview.png"
import logo9 from "../assets/logos/unnamed-removebg-preview.png"
import logo10 from "../assets/logos/vsole-removebg-preview.png"
import logo11 from "../assets/logos/waaree-removebg-preview.png"




const Maruees: React.FC = () => {
  const images: string[] = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6,
    logo7,
    logo8,
    logo9,
    logo10,
    logo11,
    

   ];

  return (
    <div className="py-20 mt-32 ">
      <Marquee imagesUrls={images} />
    </div>
  );
};

export default Maruees;