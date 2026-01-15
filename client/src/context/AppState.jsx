import { useEffect, useState } from "react";
import AppContext from "./AppContext";
import axios from "axios";
import { toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppState = (props) => {
  const url = "your backend url";
  const [products, setproducts] = useState([]);
  const [token, setToken] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState();
  const [cart,setCart]=useState([]);
  const [reload,setReload]=useState(false);
  const [userAddress,setUserAddress]=useState("");
  const [userOrder,setUserOrder]=useState([]);
  const [usermeal,setUserMeal]=useState([]);
  const [mealset,setMealset]=useState(false);
  const [milan,setMilan]=useState([]);
  const [bikaner,setBikaner]=useState([]);
  const [chinees,setChinees]=useState([]);
  const [tiffin,setTiffin]=useState([]);
  const [mealoption,setMealoption]=useState([]);
 


  useEffect(() => {
    const fetchProduct = async () => {
      const api = await axios.get(`${url}/product/all`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });

      setproducts(api.data.products);
      userProfile();
      user_Order();
     
    };
  
    fetchProduct();
    userCart(); 
    getAddress();
   
    // user_Order();
  }, [token,reload]);

  //milan
  useEffect(() => {
    const fetchmilanProduct = async () => {
      const api = await axios.get(`${url}/product/milan/all`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });

      setMilan(api.data.products);
      // console.log(api);
     
    };
    fetchmilanProduct();
  
   
    // user_Order();
  }, [token,reload]);


  //bikaner
  useEffect(() => {
    const fetchbikanerProduct = async () => {
      const api = await axios.get(`${url}/product/bikaner/all`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });

      setBikaner(api.data.products);
      // console.log(api);
     
    };
    fetchbikanerProduct();
  
   
    // user_Order();
  }, [token,reload]);

  //chinees
  useEffect(() => {
    const fetchchineesProduct = async () => {
      const api = await axios.get(`${url}/product/chinees/all`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });

      setChinees(api.data.products);
      // console.log(api);
     
    };
    fetchchineesProduct();
  
   
    // user_Order();
  }, [token,reload]);


//meal option
useEffect(() => {
  const fetchmealoptionProduct = async () => {
    const api = await axios.get(`${url}/product/mealoption/meal/all`, {
      headers: {
        "Content-Type": "Application/json",
      },
      withcredentials: true,
    });

    setMealoption(api.data.products);
    // console.log(api);
   
  };
  fetchmealoptionProduct();

 
  // user_Order();
}, [token,reload]);


  //tiffin
  useEffect(() => {
    const fetchtiffinProduct = async () => {
      const api = await axios.get(`${url}/product/tiffin/all`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });

      setTiffin(api.data.products);
      // console.log(api);
     
    };
    fetchtiffinProduct();
  
   
    // user_Order();
  }, [token,reload]);


  useEffect(() => {
    let lsToken = localStorage.getItem("token");

    if (lsToken) {
      setToken(lsToken);
      setIsAuthenticated(true);
    }
  }, []);



 

  //register

  const register = async (name, email, password) => {
    const api = await axios.post(
      `${url}/user/register`,
      { name, email, password },
      {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      }
    );
    
    return api.data;
  };

  //login

  const login = async (email, password) => {
    const api = await axios.post(
      `${url}/user/login`,
      { email, password },
      {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      }
    );

  

    if (api.data.sucess) {
      toast.success(api.data.message, {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      setToken(api.data.token);
      setIsAuthenticated(true);
      localStorage.setItem("token", api.data.token);
      return api.data;
    } else {
      toast.error(api.data.message, {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }

   
  };

  const googleAuth = async (email) => {
    try {
      const res = await axios.post(`${url}/user/google-auth`, { email });
  
      // ✅ Optional: You can set user data here directly if needed
      // setUser(res.data.user); // if user info is returned
  
      return {
        success: true,
        user: res.data.user, // if backend sends user
        token: res.data.token, // if you return token
        message: res.data.message,
      };
    } catch (err) {
      console.log("Google Auth Error: ", err?.response?.data?.message || err.message);
  
      return {
        success: false,
        message: err?.response?.data?.message || "Something went wrong in Google Auth",
      };
    }
  };

  //logout user

  const logout = () => {
    setIsAuthenticated(false);
    setToken(" ");
    localStorage.removeItem("token");
    toast.success("Logout Sucessfully", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };
  //user profile

  const userProfile = async () => {
    const api = await axios.get(`${url}/user/profile`, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withcredentials: true,
    });
    // console.log("user",api.data.user);
    setUser(api.data.user);
  };

  //add to cart
  const addToCart = async (productId, title, price, qty,hotelname ,imgSrc) => {
    const api = await axios.post(
      `${url}/cart/add`,
      { productId, title, price, qty,hotelname, imgSrc },
      {
        headers: {
          "Content-Type": "Application/json",
          Auth: token,
        },
        withcredentials: true,
      }
    );
    setReload(!reload);
  
  
    toast.success(api.data.message, {
      position: "bottom-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    }); 
  };
// setReload(!reload);
  //user cart
  const userCart = async () => {
    const api = await axios.get(`${url}/cart/user`, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withcredentials: true,
    });
   setCart(api.data.cart)
    // setUser(api.data.user);
  }; 

  //-qty

  const decreaseQty = async (productId,qty,title) => {
    const api = await axios.post(`${url}/cart/--qty`,{productId,qty,title}, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withcredentials: true,
    });
  //  setCart(api.data.cart)
    // setUser(api.data.user);
    setReload(!reload);
    toast.success(api.data.message, {
      position: "bottom-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    }); 
  }; 
  
  //remove from cart
  const removeFromCart = async (title) => {
    const api = await axios.delete(`${url}/cart/remove/${title}`, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withCredentials: true,
    });
    setReload(!reload);
    // console.log("remove item from cart ",api);
    toast.success(api.data.message, {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    //  setCart(api.data.cart);
    //  setUser("user cart ",api);
  };


    //  clear Cart
    const clearCart = async () => {
      const api = await axios.delete(`${url}/cart/clear`, {
        headers: {
          "Content-Type": "Application/json",
          Auth: token,
        },
        withCredentials: true,
      });
      setReload(!reload);
      // console.log("remove item from cart ",api);
      toast.success(api.data.message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      //  setCart(api.data.cart);
      //  setUser("user cart ",api);
    };

    //  Add Shipping Address
    const shippingAddress = async (
      fullName, mobileNo,  address, landmark, alternateMobileNo, latitude,longitude
    ) => {
      const api = await axios.post(
        `${url}/address/add`,
        { fullName, mobileNo,  address, landmark, alternateMobileNo,latitude,longitude },
        {
          headers: {
            "Content-Type": "Application/json",
            Auth: token,
          },
          withCredentials: true,
        }
      );
      setReload(!reload);
    
      toast.success(api.data.message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      return api.data;
      //  setCart(api.data.cart);
      //  setUser("user cart ",api);
    };
  
  
  // get User latest address
  const getAddress = async () => {
    const api = await axios.get(`${url}/address/get`, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withCredentials: true,
    });
    setUserAddress(api.data.userAddress);
  };

   // get User order
   const user_Order = async () => {
    const api = await axios.get(`${url}/payment/userorder`, {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withCredentials: true,
    });
    //  console.log("user order ", api.data);
    setUserOrder(api.data)
    
  };

  //user meal

  const userMeal = async (
    monday,tuesday,wed,thu,fri,sat,sun
  ) => {
    const api = await axios.post(
      `${url}/custom/add`,
      { monday,tuesday,wed,thu,fri,sat,sun },
      {
        headers: {
          "Content-Type": "Application/json",
          Auth: token,
        },
        withCredentials: true,
      }
    );
    setReload(!reload);
  
    toast.success(api.data.message, {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    console.log(api.data.success);
    setMealset(api.data.sucess)
    localStorage.setItem("custom", api.data.success);
    
    return api.data;
    //  setCart(api.data.cart);
    //  setUser("user cart ",api);

  };

  // get meal
  
  //  const getMeal = async () => {
  //   const api = await axios.get(`${url}/custom/get`, {
  //     headers: {
  //       "Content-Type": "Application/json",
  //       Auth: token,
  //     },
  //     withCredentials: true,
  //   });
  //   //  console.log("user address ", api.data.userAddress);
  //   setUserMeal(api.data.userAddress);
  // };

//add food by user
const addFoodByUser = async (food1,food2,food3,food4,hotelName,price,suggestion) => {
  const api = await axios.post(
    `${url}/product/addfoodbyuser/addfood`,
    { food1,food2,food3,food4,hotelName,price,suggestion },
    {
      headers: {
        "Content-Type": "Application/json",
        Auth: token,
      },
      withcredentials: true,
    }
  );
  setReload(!reload);


  toast.success(api.data.message, {
    position: "bottom-right",
    autoClose: 1500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
  }); 
  return api.data;
};
 


  return (
    <AppContext.Provider
      value={{
        products,
        register,
        login,
        url,
        token,
        setIsAuthenticated,
        isAuthenticated,
        logout,
        user,
        addToCart,
        cart,
        decreaseQty,
        removeFromCart,
        clearCart,
        shippingAddress,
       userAddress,
       userOrder,
       userMeal,
       usermeal,
       setMealset,
       milan,
     bikaner,
     chinees,
     tiffin,
     addFoodByUser,
     mealoption,
     googleAuth,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export default AppState;
