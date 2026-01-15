import { Link } from "react-router-dom";
import { useContext } from "react";
import "./product/dropdown.css";
import AppContext from "../context/AppContext";
// import BrevoConversations from "../message.jsx";
// import BrevoConversations from "./message.jsx";
import   CartIcon from "./cartIcon.jsx";
import SlideInMenu from "./MenuButtonNavbar.jsx";
 
const Navbar = () => {
 
  const { logout, isAuthenticated, cart } = useContext(AppContext);
 

 

  return (
    <>
      <div className="mx-1 my-1" style={{ border: "0.1px solid black"}}>
        <nav
          style={{
            backgroundColor: "#ffffff",
            // position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 1000,
          }}
          className="navbar justify-content-between"
        >
          <Link
            to={"/"}
            className="navbar-brand mx-3"
            style={{ color: "red", fontWeight: "bold", display: "flex", alignItems: "center" }}
          >
            {/* <img 
              src="/biteboxlogo.png" 
              alt="BiteBox Logo"
              style={{ width: "60px", height: "45px", objectFit: "contain" }} // Adjust the size as needed
            /> */}
            <span style={{ fontSize: "1.5rem", marginLeft: "10px" }}>BiteBox®</span>
          </Link>

        

          <div
            className="searchDiv"
            style={{
              display: "flex",
              gap: "0%",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
         
            {/* {isAuthenticated && ( */}
              {/* <Link to={"/cart"} className="btn btn-info position-relative mx-1">
                <span className="material-symbols-outlined">shopping_bag</span>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cart?.items?.length}
                  <span className="visually-hidden">unread messages</span>
                </span>
              </Link> */}
              
            
  {/* <Link to={"/offer_launching"} className="btn btn-info position-relative mx-1">
  <span className="material-symbols-outlined">
featured_seasonal_and_gifts
</span>
              </Link> */}
            
            
  
           
            {isAuthenticated && (
              <Link to={"/"} type="button" className="btn btn-danger my-2 mx-1" onClick={() => logout()}>Logout</Link>
              
            )}

{!isAuthenticated && (
               <Link to={"/login"} type="button" className="btn btn-outline-sucess my-2 mx-2">Login</Link>
            )}

            <SlideInMenu/>
            
              {/* {isAuthenticated && (
              <Link to={"/"} type="button" className="btn btn-primary my-2 mx-1" onClick={() => logout()}>Logout</Link>
              
            )} */}

           
            {/* <details className="dropdown my-2">
              <summary role="button">
                <a className="button" id="shrink2" data-bs-toggle="tooltip" data-bs-placement="left" title="Subscribe">
                𓃑
                </a>
              </summary>
              <ul>
                <li>
                  <Link to={"/timeline"}>For 1 month</Link>
                </li>
                <li>
                  <Link to={"/oderconfirmation"}>Tiffin Menu</Link>
                </li>
                <li>
                  <Link to={"/Special"}>make you meal</Link>
                </li>
                <li>
                  <Link to={"/meal"}>Customize Menu</Link>
                </li>
                <li>
                <Link to={"/Add/fev/dish/user"}>Suggest Food</Link>
                </li>
              </ul>
            </details> */}

            {/* <details className="dropdown my-2"> */}
             <>
             {/* <BrevoConversations/> */}
             {isAuthenticated && (
               <CartIcon/>
             )}
            
             </>
                {/* <Link to={"/profile"} className="button mx-3" data-bs-toggle="tooltip" data-bs-placement="left" title="UserDetail">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                    <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                  </svg>
                </Link> */}
              
              {/* <ul style={{ width: "120px" }}>
                {!isAuthenticated && (
                  <>
                    <li>
                      <Link to={"/login"}>Login</Link>
                    </li>
                    <li>
                      <Link to={"/register"}>Register</Link>
                    </li>
                  </>
                )}

                {isAuthenticated && (
                  <>
                  <div>
                 
                  </div>
                    <li>
                      <Link to={"/"} onClick={() => logout()}>Logout</Link>
                    </li>
                    <li>
                      <Link to={"/profile"}>Profile</Link>
                    </li>
                    <li>
                      <a href="https://docs.google.com/forms/d/e/1FAIpQLSfaGCic_v-axFuRpVhiEKtWm11e4518vMD5C-TDNjvWffkH1Q/viewform?usp=sf_link">Feedback</a>
                    </li>
                  </>
                )}
              </ul>
            </details> */}
          </div>
        </nav>
      </div>
      {/* <MainContent /> */}
    </>
  );
};

// const MainContent = () => {
//   return (
//     <div style={{ marginTop: "0px" }}> {/* Adjust the value as needed */}
//       {/* Your main content goes here */}
//       <h2 className="typewriter" style={{color:"#a2d2ff",backgroundColor:"#faedcd"}}>Heyy Foody...!✿</h2>

//     </div>
//   );
// };

export default Navbar;