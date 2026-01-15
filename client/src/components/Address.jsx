// Address.jsx
import { Link, useNavigate } from "react-router-dom";
import "./address.css";
import { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";

const Address = () => {
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 400);
    const { shippingAddress, userAddress } = useContext(AppContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        mobileNo: "",
      
        address: "",
        landmark: "",
        alternateMobileNo: "",
        latitude: "",
        longitude: "",
    });

    useEffect(() => {
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 400);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData((prev) => ({
                    ...prev,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                }));
            }, (error) => console.error("Error fetching location:", error));
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    }, []);
    const onChangeHandler = (e) => {
        const { name, value } = e.target;
    
        if (name === 'mobileNo' || name === 'alternateMobileNo') {
            let newValue = value.replace(/^\+91/, ''); // remove +91 from start
            setFormData({ ...formData, [name]: newValue });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };
    

    const submitHandler = async (e) => {
        e.preventDefault();
        const { fullName, mobileNo,  address, landmark, alternateMobileNo, latitude, longitude } = formData;

        if (!fullName || !mobileNo || !address || !landmark) {
            alert("Please fill all required fields");
            return;
        }

        const result = await shippingAddress(fullName, mobileNo, address, landmark, alternateMobileNo, latitude, longitude);
        if (result.success) navigate("/checkout");

        setFormData({
            fullName: "",
            mobileNo: "",
           
            address: "",
            landmark: "",
            alternateMobileNo: "",
            latitude: "",
            longitude: "",
        });
    };

    return (
        <div className="address-container">
            <div className="address-left">
                <i className="fas fa-shipping-fast" style={{ fontSize: '36px', color: '#fff' }}></i>
                <h3>Welcome</h3>
                {userAddress && (
                <div style={{ margin: '5px' }}>
                    <button onClick={() => navigate("/checkout")} className="submit-btn" style={{ backgroundColor: '#ffc107', color: '#000' }}>
                        Use Old Address
                    </button>
                </div>
            )}
            </div>

            <div className="card-custom">
                <div className="form-wrapper">
                    <h4 style={{ textAlign: 'center', color: '#495057', marginBottom: '20px' }}>Delivery Details</h4>
                    <form onSubmit={submitHandler} autoComplete="off">
                        <div className="row mb-4">
                            <div className="col">
                                <input
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={onChangeHandler}
                                    type="text"
                                    className="input-custom"
                                    placeholder="Full Name*"
                                    required
                                />
                            </div>
                            <div className="col">
                                <input
                                    name="mobileNo"
                                    value={formData.mobileNo}
                                    onChange={onChangeHandler}
                                    type="text"
                                    className="input-custom"
                                    placeholder="Mobile Number*"
                                    required
                                />
                            </div>
                        </div>

                        <div className="row mb-4">
                            <div className="col">
                                <input
                                    name="alternateMobileNo"
                                    value={formData.alternateMobileNo}
                                    onChange={onChangeHandler}
                                    type="text"
                                    className="input-custom"
                                    placeholder="offer code"
                                />
                            </div>
                            {/* <div className="col">
                                <input
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={onChangeHandler}
                                    type="number"
                                    className="input-custom"
                                    placeholder="pin/"
                                    
                                />
                            </div> */}
                        </div>

                        <div className="row mb-4">
                            <div className="col">
                                <input
                                    name="address"
                                    value={formData.address}
                                    onChange={onChangeHandler}
                                    type="text"
                                    className="input-custom"
                                    placeholder="Full Address / Nearby*"
                                    required
                                />
                            </div>
                            <div className="col">
                                <input
                                    name="landmark"
                                    value={formData.landmark}
                                    onChange={onChangeHandler}
                                    type="text"
                                    className="input-custom"
                                    placeholder="Landmark / House No*"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="submit-btn">Place Order</button>
                    </form>
                </div>
            </div>

           
        </div>
    );
};

export default Address;