import { Link } from "react-router-dom"
import "./timeline.css"

const Timeline = () => {
  return (
    <>
     <div className="timeline-container">
  
  <Link to={"/register"}  className="timeline-point" >
    <i className="fa-solid fa-icons"></i>
    <div className="popup">
      <div className="popup-number">1</div>
      <div className="popup-details">
        <div className="popup-title">SIGN UP</div>
        Sign up using your email and register your details including name, phone no., address. These details will be kept safe within our servers.
      </div>
    </div>
  </Link>




  
  <Link to={"/meal"} className="timeline-point">
    <i className="fa-solid fa-copyright"></i>
    <div className="popup">
      <div className="popup-number">2</div>
      <div className="popup-details">
        <div className="popup-title">CUSTOMISE IT OR CHOOSE PLAN </div>
        Personalize your meal experience by customizing your chosen plan. You can select specific dishes, adjust portion sizes and duration of subscription.
      </div>
    </div>
  </Link>


  <div className="timeline-point">
    <i className="fa-solid fa-bullseye"></i>
    <div className="popup">
      <div className="popup-number">3</div>
      <div className="popup-details">
        <div className="popup-title">MAKE PAYMENT</div>
        Proceed to secure payment to complete your order. We offer a range of payment options, including credit/debit cards.
      </div>
    </div>
  </div>

  
  <div className="timeline-point">
    <i className="fa-solid fa-compass"></i>
    <div className="popup">
      <div className="popup-number">4</div>
      <div className="popup-details">
        <div className="popup-title">DELIVERY</div>
        Your meal has arrived, and it’s time to dig in! Enjoy the delicious and freshly prepared tiffin that’s been tailored to your tastes. 
      </div>
    </div>
  </div>


  <div className="timeline-point">
    <i className="fa-solid fa-face-grin-beam-sweat"></i>
    <div className="popup">
      <div className="popup-number">5</div>
      <div className="popup-details">
        <div className="popup-title">ENJOY YOUR BOX</div>
        Your box has arrived, and it’s time to dig in! Enjoy the delicious and freshly prepared tiffin that’s been tailored to your tastes. 
      </div>
    </div>
  </div>
</div>
    </>
  )
}

export default Timeline
