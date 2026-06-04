// // components/Navbar.jsx

// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// function Navbar() {

//   const navigate = useNavigate();

//   return (

//     <nav className="w-full flex items-center justify-between px-4 py-0.5 bg-black shadow-sm border-b border-gray-200">


//       {/* LOGO */}
//       <div className="flex items-center gap-3">

//         <div>

//           <h1 className="text-xl font-black tracking-tight text-gray-100">
//             Inkfiniti
//           </h1>

//         </div>

//       </div>

//       {/* NAV LINKS */}
//       <div className="flex items-center gap-4">

//         <button
//           onClick={() => navigate('/')}
//           className="text-gray-700 hover:text-black font-semibold transition-all"
//         >
//           Home
//         </button>

//         <button
//           onClick={() => navigate('/catalog')}
//           className="text-gray-700 hover:text-black font-semibold transition-all"
//         >
//           Catalog
//         </button>

//         <button
//           onClick={() => navigate('/customizer')}
//           className="px-5 py-0.5 bg-black text-white rounded-xl font-semibold hover:scale-105 transition-all"
//         >
//           Start Designing
//         </button>

//       </div>

//     </nav>

//   );
// }

// export default Navbar;



// components/Navbar.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {

  const navigate = useNavigate();

  return (

  

    <nav className="
      w-full
      h-16
      flex
      items-center
      justify-between
      px-4
     bg-white/10
  backdrop-blur-xl
  border border-white/20
    ">

      {/* LOGO */}
      <div>

        <h1 className="
          text-xl
          leading-none
          font-black
          text-white
        ">
          Inkfiniti
        </h1>

      </div>

      {/* NAV LINKS */}
      <div className="flex items-center gap-4">

        <button
          onClick={() => navigate('/')}
          className="
            text-sm
            leading-none
            text-gray-300
            hover:text-white
            font-medium
          "
        >
          Home
        </button>

        <button
          onClick={() => navigate('/catalog')}
          className="
            text-sm
            leading-none
            text-gray-300
            hover:text-white
            font-medium
          "
        >
          Catalog
        </button>

        <button
          onClick={() => navigate('/customizer')}
          className="
           text-sm
            leading-none
            text-gray-300
            hover:text-white
            font-medium
          "
        >
          Design
        </button>

          <button
          onClick={() => navigate('/login')}
          className="
           text-sm
            leading-none
            text-gray-300
            hover:text-white
            font-medium
          "
        >
          Login
        </button>

          <button
          onClick={() => navigate('/signup')}
          className="
           text-sm
            leading-none
            text-gray-300
            hover:text-white
            font-medium
          "
        >
          Sign Up
        </button>

      </div>

    </nav>

  );
}

export default Navbar;