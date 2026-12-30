import { useEffect, useState } from "react";
import { toast } from 'react-toastify';

// Chinease
import manchowSoup from "./img/veg/Manchow soup.jpg"
import pannerChilliDry from "./img/veg/Panner_Chilli_Dry.jpg"
import manchurianDry from "./img/veg/Manchurian.jpg"
// Panjabi
import pannerBurji from "./img/veg/Panner_Bhurji.jpg"
import pannerTufani from "./img/veg/Panner_Tufani.jpg"
import pannerMasala from "./img/veg/Panner_Masala.jpg"
// Dosa
import jinniroll from "./img/veg/Jinni_Roll.jpg"
import masala from "./img/veg/Masala_dosa.jpg"
import classicTanduri from "./img/veg/Classic_Tandori.jpg"
//chicken
import chickenMasala from "./img/non-veg/chiken-masala.jpg"
import chickenToofani from "./img/non-veg/chikenToofani.jpg"
import chickenTanduri from "./img/non-veg/chiken-tanduri.jpg"
//fish
import fishFry from "./img/non-veg/fish-fry.jpg"
import fishCurry from "./img/non-veg/fish-curyy.jpg"
import fishTikka from "./img/non-veg/fish-tikka.jpg"
import Cart from "./Cart";
import axios from "axios";
const MENU = [
  {
    category: "Veg",
    subCategories: [
      {
        name: "Chinease",
        items: [
          { id: 1, name: "Manchow Soup", img: manchowSoup, Price: "100", ingredients: "The ingredients for veg Manchow soup include cabbage, carrots, French beans, capsicum, spring onions, coriander leaves, garlic, ginger, green chilies, vegetable stock, cornflour, soy sauce, chili sauce, vinegar, black pepper, salt, sugar, oil, water, and crispy fried noodles." },

          { id: 2, name: "Manchurian Dry", img: manchurianDry, Price: "120", ingredients: "The ingredients for Manchurian dry include cabbage, carrots, capsicum, onions, spring onions, garlic, ginger, green chilies, cornflour, maida, soy sauce, chili sauce, ketchup, vinegar, salt, white pepper, black pepper, sugar, oil, and water." },

          { id: 3, name: "Panner Chilli Dry", img: pannerChilliDry, Price: "250", ingredients: "The ingredients for dry paneer chilli include paneer, capsicum, onions, spring onions, garlic, ginger, green chilies, cornflour, maida, soy sauce, red chili sauce, tomato ketchup, vinegar, black pepper, salt, sugar, oil, and water." },

        ]
      },
      {
        name: "Punjabi",
        items: [
          { id: 1, name: "Panner Tufani", img: pannerTufani, Price: "250", ingredients: "The ingredients are paneer, onions, tomatoes, capsicum, ginger, garlic, green chilies, cashews, melon seeds, fresh cream, butter, oil, kasuri methi, coriander leaves, garam masala, red chili powder, turmeric, coriander powder, whole spices, and salt." },

          { id: 2, name: "Panner Masala", img: pannerMasala, Price: "270", ingredients: "The ingredients are paneer, onions, tomatoes, ginger-garlic paste, curd (yogurt) or fresh cream, ghee/oil, kasuri methi, coriander leaves, garam masala, red chili powder, turmeric, coriander powder, whole spices (bay leaf, cinnamon, cloves, cardamom, cumin), and salt" },

          { id: 3, name: "Paneer Bhurji", img: pannerBurji, Price: "200", ingredients: "The ingredients are crumbled paneer, onions, tomatoes, capsicum, ginger, garlic, green chilies, cumin seeds, turmeric, red chili powder, coriander powder, garam masala, kasuri methi, fresh coriander leaves, lemon juice, oil or butter, and salt." },
        ]
      },
      {
        name: "Dosa",
        items: [
          { id: 1, name: "Masala Dosa", img: masala, Price: "100", ingredients: "The ingredients are butter(amul), onion, capsicum, potato masala (sukhi bhaji), red chili powder, coriander powder, spring onion, salt, oil." },

          { id: 2, name: "Jinni Roll", img: jinniroll, Price: "190", ingredients: "The ingredients are butter(amul), cheasse(amul), panner(amul), carrot, beat, cabbge, onion, capsicum, red chili powder, coriander powder, spring onion, salt, tomato ketchup, green chili souce." },

          { id: 3, name: "Classic Tanduri", img: classicTanduri, Price: "280", ingredients: "The ingredients are  butter(amul), cheasse(amul), panner(amul),three types of capsicum(green, red, yellow), panner peices, mayoniease, peri peri mayoniease, tomato ketchup, green chili souce." },
        ]
      }
    ]
  },
  {
    category: "Non-Veg",
    subCategories: [
      {
        name: "Chicken",
        items: [
          { id: 1, name: "Chicken Masala", img: chickenMasala, Price: "180", ingredients: "The ingredients for Chicken Masala include Chicken, onions, tomatoes, ginger-garlic paste, green chilies, yogurt (curd), oil/ghee, coriander leaves, kasuri methi, garam masala, red chili powder, turmeric, coriander powder, whole spices (bay leaf, cinnamon, cloves, cardamom), and salt." },

          { id: 2, name: "Chicken Toofani", img: chickenToofani, Price: "300", ingredients: "The ingredients for Chicken Toofani include Chicken, onions, tomatoes, capsicum, green chilies, ginger, garlic, cashews, melon seeds, fresh cream, butter, oil, kasuri methi, garam masala, spicy red chili powder, turmeric, coriander powder, whole spices, and salt." },

          { id: 3, name: "Chicken Tandoori", img: chickenTanduri, Price: "400", ingredients: "The ingredients for Chicken Tandoori include Chicken (leg/breast pieces), hung curd (thick yogurt), ginger-garlic paste, lemon juice, mustard oil, Kashmiri red chili powder, turmeric, cumin powder, coriander powder, garam masala, chaat masala, kasuri methi, and salt." },

        ]
      },
      {
        name: "Fish",
        items: [
          { id: 1, name: "Fish Fry", img: fishFry, Price: "150", ingredients: "The ingredients for Fish Fry include  Firm fish pieces (like surmai/kingfish, pomfret, rohu, or bangda), ginger-garlic paste, lemon juice, red chili powder, Kashmiri chili powder, turmeric powder, coriander powder, cumin powder, garam masala, black pepper, curry leaves, rice flour or besan (optional for crispness), oil, and salt." },

          { id: 2, name: "Fish Curry", img: fishCurry, Price: "300", ingredients: "The ingredients for Fish Curry include  Fish pieces, onions, tomatoes, ginger-garlic paste, green chilies, coconut milk or grated coconut (for coastal styles), tamarind pulp or kokum, curry leaves, coriander leaves, mustard seeds, cumin seeds, turmeric, red chili powder, coriander powder, garam masala, oil, water, and salt." },

          { id: 3, name: "Fish Tikka", img: fishTikka, Price: "450", ingredients: "The ingredients for Fish Tikka include Boneless fish cubes (such as basa or surmai), hung curd (thick yogurt), ginger-garlic paste, lemon juice, mustard oil, ajwain (carom seeds), Kashmiri red chili powder, turmeric, cumin powder, coriander powder, garam masala, chaat masala, kasuri methi, and salt." },
        ]
      }
    ]
  }
]

const Menu = () => {
  const [category, setCategory] = useState("Veg");      // Veg or Non-Veg
  const [subName, setSubName] = useState("All");        // All, Dosa, Fish...
  const [openId, setOpenId] = useState(null);           // card with open ingredients


  //order list visible 
  const [orderList, setOrderList] = useState(false);

  // The selected category object (Veg or Non-Veg)
  const selected = MENU.find((cat) => cat.category === category);

  // Pill names: "All" + the sub-category names of the selected category
  const pillNames = ["All", ...selected.subCategories.map((sub) => sub.name)];

  // Which sub-categories to show
  let visibleSubs = selected.subCategories;
  if (subName !== "All") {
    visibleSubs = visibleSubs.filter((sub) => sub.name === subName);
  }

  const pickCategory = (name) => {
    setCategory(name);
    setSubName("All");
    setOpenId(null);
  };

  const pickSub = (name) => {
    setSubName(name);
    setOpenId(null);
  };

  const toggleCard = (id) => {
    setOpenId(openId === id ? null : id);
  };

  //increment and decrement
  const [counts, setCounts] = useState({});

  const increase = (id) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrease = (id) => {
    setCounts((prev) => ({ ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) }));
  };

  //Add to cart
  const [cart, setCart] = useState([]);

  const addToCart = (item, id) => {
    const quantity = counts[id] || 0;

    // If the user hasn't selected a quantity
    if (quantity === 0) {
      toast.error("Select quantity first!");
      return;
    }

    const price = Number(item.price ?? item.Price);

    // Checking if the item is already in the cart
    const existing = cart.find((c) => c.id === id);
    const newQuantity = (existing?.quantity || 0) + quantity;

    // Cart item
    const cartItem = {
      id: id,
      name: item.name,
      price: price,
      quantity: newQuantity,
      total: price * newQuantity,
    };

    // Update it in the same position if it exists, otherwise add it
    const newCart = existing
      ? cart.map((c) => (c.id === id ? cartItem : c))
      : [...cart, cartItem];

    setCart(newCart);
    console.log("Added item:", cartItem);
    console.log("Full cart:", newCart);
    toast.success(`${quantity} x ${item.name} added to cart`);

    // Reset this card's counter to 0
    setCounts((prev) => ({ ...prev, [id]: 0 }));
  };

  // Place order
  const placeOrder = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/order",
        { items: cart },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      toast.success(response.data.message || "Order placed!");
      setCart([]);
    } catch (error) {
      toast.error(error.response?.data?.message || "Server Error!");

      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setTimeout(() => window.location.replace("/login"), 1500);
      }
    }
  };

  //for login req
  const token = localStorage.getItem("token");

  const loginToast = () => {
    toast.error("Login First!")
  }


  return (
    <section id="menu" className="relative w-full bg-black px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-10">
      {/* Heading */}
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-red-500 sm:text-lg sm:tracking-[0.4em]">Our Menu</p>
        <h2 className="mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
          Taste The Fire
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
          Freshly prepared dishes, made with hand-picked spices. <br className="hidden sm:block" />
          Tap any dish to see what goes into it.
        </p>
      </div>

      {/* Veg / Non-Veg buttons */}
      <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
        {MENU.map((cat) => (
          <button key={cat.category} type="button" onClick={() => pickCategory(cat.category)} className={category === cat.category ? "cursor-pointer rounded-full bg-red-600 px-5 py-2 text-sm sm:px-6 sm:text-base" : "cursor-pointer rounded-full bg-white/10 px-5 py-2 text-sm text-white/70 hover:bg-red-500 sm:px-6 sm:text-base"}> {cat.category}
          </button>
        ))}
      </div>

      {/* Sub-category pills */}
      <div className="mt-6 flex flex-wrap justify-center gap-2 px-1">
        {pillNames.map((name) => (
          <button key={name} type="button" onClick={() => pickSub(name)} className={subName === name ? "rounded-full bg-amber-300 px-4 py-1 text-sm font-bold text-black cursor-pointer" : "rounded-full border border-white/30 px-4 py-1 text-sm text-white/80 cursor-pointer"}>
            {name}
          </button>
        ))}
      </div>

      {/* Dishes */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-10">
        {visibleSubs.map((sub) => (
          <div key={sub.name}>
            <h3 className="mb-4 text-xl font-bold text-amber-300 sm:text-2xl">{sub.name}</h3>
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {sub.items.map((item) => {
                const id = sub.name + "-" + item.name;
                const isOpen = openId === id;
                const count = counts[id] || 0;

                return (
                  <div key={id} className="min-w-0 rounded bg-white/20 p-4 sm:p-5">
                    <img src={item.img} alt={item.name} className="mb-3 aspect-[4/3] w-full rounded object-cover sm:aspect-video" />
                    <div className="flex min-w-0 items-start justify-between gap-2">
                      <h4 className="min-w-0 break-words text-base font-bold sm:text-lg">{item.name}</h4>
                      <span className="shrink-0 font-bold text-amber-300">₹{item.Price}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <div className="flex w-24 shrink-0 items-center justify-center gap-5 rounded bg-white/30 p-2 shadow-md shadow-black backdrop-blur-2xl">
                        <button type="button" className="font-bold cursor-pointer" onClick={() => decrease(id)}>-</button>
                        <span>{count}</span>
                        <button type="button" className="font-bold cursor-pointer" onClick={() => increase(id)}>+</button>
                      </div>
                      <button type="button" onClick={() => (token ? addToCart(item, id) : loginToast())} className="rounded bg-red-600 px-3 py-2 text-sm font-bold shadow-md shadow-black active:scale-95 hover:bg-red-500 cursor-pointer">Add Cart</button>
                    </div>

                    {isOpen && (
                      <p className="mt-3 text-sm text-white/90">{item.ingredients}</p>
                    )}

                    <button type="button" onClick={() => toggleCard(id)} className="mt-3 text-sm font-bold text-amber-300 cursor-pointer">
                      {isOpen ? "Hide ingredients" : "Show ingredients"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setOrderList(!orderList)} className="fixed bottom-4 right-4 z-50 rounded-full bg-white p-3 text-black shadow-lg transition-all duration-300 hover:scale-110 hover:bg-black hover:text-white hover:shadow-sm hover:shadow-white active:scale-90 sm:bottom-6 sm:right-6 lg:bottom-20 lg:right-10 cursor-pointer">
        <i className="fa-solid fa-cart-shopping p-1"></i>
      </button>
      {orderList && <Cart cart={cart} placeOrder={placeOrder} onClose={() => setOrderList(false)} />}
    </section >
  );
}
export default Menu;