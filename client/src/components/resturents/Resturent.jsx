
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import './resturent.css';

const restaurants = [

  {
    hotelname:'/tiffin-menu',
    name: 'Tiffin Menu',
    image: 'https://media.istockphoto.com/id/1287579270/photo/indian-food-in-a-tiffin.jpg?s=612x612&w=0&k=20&c=fdNiLi_eE_g3adYoEAzOnfsanxJrCZlXvpWEpv-_E20=',
    description: 'Delicious non-vegetarian Indian food recipes.',
  },

  {
    hotelname:'/milan/product',
    name: 'Milan',
    image: 'https://imgcld.yatra.com/ytimages/image/upload/t_seo_Hotel_w_930_h_550_c_fill_g_auto_q_40_f_jpg/v7258375786/Hotel/Faridabad/00045556/2020_01_11_57RLh5.jpg',
    description: 'Butter chicken served with naan and rice.',
  },
  {
    hotelname:'Pizza/product',
    name: 'Pizza Live',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg',
    description: 'Assorted Indian dishes including curries and naan.',
  },
  {
    hotelname:'meal/option',
    name: 'Meal',
    image: 'https://i.pinimg.com/564x/fd/13/dd/fd13ddf823c248f80daaeaa650adb749.jpg',
    description: 'Delicious non-vegetarian Indian food recipes.',
  },
  {
    hotelname:'/chinees/product',
    name: 'Your Fev 😋',
    image: 'https://lookingglass.montroseschool.org/wp-content/uploads/pasted-image-0-2-900x618.png',
  },
  {
    hotelname:'/combo_offer',
    name: 'Bajranji Bikaner',
    image: 'https://b.zmtcdn.com/data/pictures/3/6143/734b07b41548e9f1a60ea1c36dc9a5dc.jpg',
    description: 'A crowd dining brunch with multiple food options.',
  },
  {
    hotelname:'milan/product',
    name: 'Grand Highway',
    image: 'https://media.istockphoto.com/id/665380564/photo/brunch-choice-crowd-dining-food-options-eating-concept.jpg?s=612x612&w=0&k=20&c=tmgKmbVIDTGY1LC8ATnCQtuMPJoySbZ_HAJETS2jv2E=',
   
  },
  // {
  //   hotelname:'/chinees/product',
  //   name: 'Fast Food',
  //   image: 'https://lookingglass.montroseschool.org/wp-content/uploads/pasted-image-0-2-900x618.png',
   
  // },
  // Add more restaurants as needed
];

export const Home = () => {
  return (
    <div className="card-container121">
      {restaurants.map((restaurant) => (
        <Link to={`${restaurant.hotelname}`} key={restaurant.id} className="card-link">
          <div className="card-inner">
            <div className="inside-card">
              <div className="photo">
                <img src={restaurant.image} alt={restaurant.name} />
              </div>
              <div className="restaurant-name">{restaurant.name}</div>
              
              
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export const RestaurantDetail = () => {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id.toString() === id);

  if (!restaurant) {
    return <div>Restaurant not found!</div>;
  }

  return (
    <div className="restaurant-detail">
      <h1>{restaurant.name}</h1>
      <img src={restaurant.image} alt={restaurant.name} className="restaurant-image" />
      <p>{restaurant.description}</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};



