

// import React from 'react';
// import {
//   BrowserRouter,
//   Routes,
//   Route,
// } from 'react-router-dom';


// import Navbar from './components/tshirtcatalogue/Navbar';

// import HomePage from './components/Homepage';
// import TshirtShowcase from './components/tshirtcatalogue/Tshirtshowcase';
// import Customizer from './components/customiser/Customiser';
// import Footer from './components/footer';
// import Login from './components/Login';
// import Signup from './components/Signup';

// function App() {

//   return (

//     <BrowserRouter>

//       {/* COMMON NAVBAR */}
//       <Navbar />

//       {/* ALL PAGES */}
//       <Routes>

//         <Route
//           path="/"
//           element={<HomePage />}
//         />

//         <Route
//           path="/catalog"
//           element={<TshirtShowcase/>}
//         />

//         <Route
//           path="/customizer"
//           element={<Customizer />}
//         />

//          <Route
//           path="/login"
//           element={<Login />}
//         />


//  <Route
//           path="/signup"
//           element={<Signup />}
//         />
//       </Routes>

//       <Footer/>

//     </BrowserRouter>

//   );
// }

// export default App;


import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/tshirtcatalogue/Navbar';

import HomePage from './components/Homepage';
import TshirtShowcase from './components/tshirtcatalogue/Tshirtshowcase';
import Customizer from './components/customiser/Customiser';
import Footer from './components/footer';
import Login from './components/Login';
import Signup from './components/Signup';


// -----------------------------------
// LAYOUT COMPONENT
// -----------------------------------
function Layout() {

  const location = useLocation();

  // PAGES WHERE NAVBAR + FOOTER HIDDEN
  const hideLayout =
    location.pathname === '/login' ||
    location.pathname === '/signup';

  return (

    <>

      {/* NAVBAR */}
      {!hideLayout && <Navbar />}

      {/* ROUTES */}
      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/catalog"
          element={<TshirtShowcase />}
        />

        <Route
          path="/customizer"
          element={<Customizer />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

      </Routes>

      {/* FOOTER */}
      {!hideLayout && <Footer />}

    </>

  );
}


// -----------------------------------
// APP
// -----------------------------------
function App() {

  return (

    <BrowserRouter>

      <Layout />

    </BrowserRouter>

  );
}

export default App;