import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/footer";
import Loading from "../Pages/Loading";
import { ToastContainer } from "react-toastify";

const HomeLayout = () => {
  const {state} = useNavigation();

  return (
    <div>
      <nav>
        <Navbar></Navbar>
      </nav>

      <main>
       <section>
        <ToastContainer 
         position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}        
        pauseOnHover
        draggable
        theme="colored"
        style={{ zIndex: 9999 }}
        
        />
       </section>
        <section>
           {state =="loading"? <Loading></Loading>:<Outlet></Outlet>}
        </section>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
