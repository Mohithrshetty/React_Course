import React from "react";
import ReactDOM from "react-dom/client";

// planning for food ordering website
/* 
Header Component
    - logo
    -navLinks
Body Component
  -searchBar
  -Hotel Card container
   -- Build seperate container for img,rating
Footer Component
   -contact,links,copyright

*/

//resturant data from swiggy API

// const resList = {
//   type: "restaurant",
//   data: {
//     id: "830418",
//     name: "Indian Coffee House",
//     cloudinaryImageId: "data:image/jpeg;base64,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",
//     locality: "Chhindwara City",
//     areaName: "Khajri Chowk",
//     costForTwo: "₹300 for two",
//     cuisines: ["South Indian", "Chinese", "Fast Food"],
//     avgRating: 4.5,
//     sla: { slaString: "50-60 mins" },
//     isOpen: true
//   }
// };

const resList = [
  {
    id: "1",
    name: "Spice Villa",
    cloudinaryImageId:
      "https://media.istockphoto.com/id/1203038748/photo/21-burger-on-a-black-background-for-the-menu-black-and-white-burgers-with-meat-chicken-cutlet.webp?s=1024x1024&w=is&k=20&c=tMe_VFs7-FCcVLtsuUWWWemOxepi6H9hRSQuS8Xss9Y=",
    cuisines: ["Indian", "Chinese"],
    deliveryTime: 30,
    rating: 4.2,
  },
  {
    id: "2",
    name: "Pizza Palace",
    cloudinaryImageId:
      "https://www.foodiesfeed.com/wp-content/uploads/ff-images/2025/06/crispy-fried-chicken-drumstick-in-hot-oil.webp",
    cuisines: ["Italian", "Fast Food"],
    deliveryTime: 25,
    rating: 4.5,
  },
  {
    id: "3",
    name: "Burger Hub",
    cloudinaryImageId:
      "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Dosa.png",
    cuisines: ["Burgers", "Fast Food"],
    deliveryTime: 20,
    rating: 4.0,
  },
  {
    id: "4",
    name: "Sushi World",
    cloudinaryImageId: "https://picsum.photos/200/150?food=4",
    cuisines: ["Japanese", "Seafood"],
    deliveryTime: 40,
    rating: 4.7,
  },
  {
    id: "5",
    name: "Taco Town",
    cloudinaryImageId: "https://picsum.photos/200/150?food=5",
    cuisines: ["Mexican", "Fast Food"],
    deliveryTime: 25,
    rating: 4.1,
  },
  {
    id: "6",
    name: "Green Garden",
    cloudinaryImageId: "https://picsum.photos/200/150?food=6",
    cuisines: ["Salads", "Healthy Food"],
    deliveryTime: 15,
    rating: 4.3,
  },
  {
    id: "7",
    name: "Curry Corner",
    cloudinaryImageId: "https://picsum.photos/200/150?food=7",
    cuisines: ["Indian", "Vegetarian"],
    deliveryTime: 35,
    rating: 4.0,
  },
  {
    id: "8",
    name: "Noodle Nest",
    cloudinaryImageId: "https://picsum.photos/200/150?food=8",
    cuisines: ["Chinese", "Thai"],
    deliveryTime: 30,
    rating: 4.4,
  },
  {
    id: "9",
    name: "BBQ Barn",
    cloudinaryImageId: "https://picsum.photos/200/150?food=9",
    cuisines: ["Barbecue", "American"],
    deliveryTime: 45,
    rating: 4.6,
  },
  {
    id: "10",
    name: "Dessert Delight",
    cloudinaryImageId: "https://picsum.photos/200/150?food=10",
    cuisines: ["Desserts", "Bakery"],
    deliveryTime: 20,
    rating: 4.8,
  },
];

//Header Component

const HeaderComponent = () => {
  return (
    <div className="Header">
      <div className="logo">
        <img
          src="data:image/png;base64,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"
          alt="logo"
        />
      </div>
      <div className="NavItems">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

//restoCardComponent

const Restocard = (props) => {
  const { resData } = props;
  const {name,cuisines,costForTwo,rating,deliveryTime,cloudinaryImageId}=resData;

  return (
    <div className="res-card">
      <img src={cloudinaryImageId} alt={resData.name} />

      <h3>{name}</h3>
      <h4>{cuisines}</h4>
      <h5>{costForTwo}</h5>
      <h5>{rating} ratings</h5>
      <h5>{deliveryTime} minutes</h5>
    </div>
  );
};

const BodyComponent = () => {
  return (
    <div className="Body">
      <div className="Search">Search</div>
        <div className="restroContainer">
      {resList.map((restaurantData)=>(
    
  <Restocard resData={restaurantData} key={restaurantData.id}/>
        
      ))}
      </div>
    </div>
  );
};

//App Layout

const AppLayout = () => {
  return (
    <div className="app">
      <HeaderComponent />
      <BodyComponent />
    </div>
  );
};

//root
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
