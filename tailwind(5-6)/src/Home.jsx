import React from "react";

const Home = () => {
  const categories = [
    { name: "Kids", img: "https://th.bing.com/th/id/OIP.VnjWHQK8Yif9GN3EoDbqwwHaE8?w=281&h=187&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
    { name: "Kids Wear", img: "https://th.bing.com/th/id/OIP.dnDpKYyPq9vLlvBeYHZHhgHaKX?w=89&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
    { name: "Mobiles", img: "https://th.bing.com/th?q=Mobile+iPhone+15&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.6&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" },
    { name: "Electronics", img: "https://th.bing.com/th/id/OIP.Ebz5SJ8kIeI8xLyP_2Zc4gHaFj?w=242&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
    { name: "Fashion", img: "https://th.bing.com/th/id/OIP.hqn-snVHv76tRdPLrCasugHaLH?w=186&h=279&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
    { name: "Home & Furniture", img: "https://th.bing.com/th/id/OIP.7gyAghJ9lhFt-Tfres-iuQHaFA?w=244&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
    { name: "Grocery", img: "https://th.bing.com/th?q=Grocery+Shopping+Bags&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.6&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" },
    { name: "Flight Bookings", img: "https://th.bing.com/th?q=Flight+Front+View&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.6&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" },
    { name: "Appliances", img: "https://th.bing.com/th?q=Background+for+Home+Appliances&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.6&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" },
    { name: "Toys & More", img: "https://th.bing.com/th?q=Spider-Man+Toys&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.6&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" },
  ];

  const sections = [
    {
      
      title: "Best Of Electronics",
      products: [
        { name: "Airpods", price: "$100", img: "https://th.bing.com/th/id/OIP.9-0J6y8BJiAlJ23uByM0BwHaHa?w=187&h=187&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Printer", price: "$200", img: "https://th.bing.com/th/id/OIP.ifLyOGBBicgB4-_CmWNK-QHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" }, 
        { name: "Shave Trimmer", price: "$150", img: "https://th.bing.com/th/id/OIP.3AxP778RiMkxT6sTB2JAGwHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Cameras", price: "$300", img: "https://th.bing.com/th/id/OIP.7OEhSLQz7dRToVwbzyXMowHaHa?w=149&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Watches", price: "$180", img: "https://th.bing.com/th/id/OIP.BgZmikIiDlBliFmeMFB_pQHaKG?w=142&h=195&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
      
      ],
    },
    {
      title: "Beauty, Food, Toys",
      products: [
        { name: "Cycles", price: "$150", img: "https://th.bing.com/th/id/OIP.uqgMMrDguDQjZktvjWxzcAHaGB?w=255&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Remote Toys", price: "$90", img: "https://ts1.mm.bing.net/th?id=OIP.RoXkNtpi-JxkC-6wSrKLjQHaHa&pid=15.1" },
        { name: "Stationery", price: "$10", img: "https://th.bing.com/th/id/OIP.gKitYSms7B_tIH54D7sLXwHaE8?w=277&h=186&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Teddy Bear", price: "$40", img: "https://th.bing.com/th/id/OIP.esvQc4ElklINwGwa2VxpOAHaI1?w=154&h=183&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Dry Fruits", price: "$50", img: "https://ts2.mm.bing.net/th?id=OIP.XBjNvKdP8S1KcRmUFgyQ3AHaFH&pid=15.1" },
      ],
    },
    {
    title: "Summer Fashion",
      products: [
        { name: "Men Sports Shoes", price: "$150", img: "https://ts4.mm.bing.net/th?id=OIP.fLaJ131U5EB01JcuBwKICQHaHa&pid=15.1" },
        { name: "Back Packs", price: "$90", img: "https://th.bing.com/th/id/OIP.HmP_L89yMIc_83cXQdkidwHaHa?w=202&h=202&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Sport Bags", price: "$10", img: "https://th.bing.com/th/id/OIP.0wFdhOl3mssTTDA6Mpt67QHaLL?w=134&h=202&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3" },
        { name: "Mens Wear Shorts", price: "$40", img: "https://th.bing.com/th/id/OIP._xsrhpw37DJrJ4GJLtLCMAHaLH?w=193&h=290&c=7&r=0&o=5&dpr=1.6&pid=1.7" },
        { name: "Mens Slippers", price: "$50", img: "https://th.bing.com/th/id/OIP.mE8l0z1VATfTCquMF1C2eQHaE8?w=300&h=200&c=7&r=0&o=5&dpr=1.6&pid=1.7" },
      ],
    },
  ];

return (
    <div className="flex flex-col min-h-screen">
      <div className="p-4 flex-grow">
        {/* Banner */}
        <div className="w-full h-60 bg-yellow-400 flex items-center justify-center rounded-lg mb-6 shadow-md">
          <h1 className="text-3xl font-bold text-white">🎉 Offers Are Live!</h1>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-20 h-20 object-contain mb-2"
              />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
          ))}
        </div>
         {/* Product Sections */}
        {sections.map((section, index) => (
          <div key={index} className="mb-12">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{section.title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {section.products.map((product, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center">
                  <img src={product.img} alt={product.name} className="w-24 h-24 object-contain mb-2" />
                  <span className="text-sm font-medium text-center">{product.name}</span>
                  <span className="text-gray-600 text-xs">{product.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>

      {/* Footer */}
      <footer className="bg-[#172337] text-white text-sm mt-10">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          <div>
            <h3 className="text-gray-400 font-semibold mb-3">About</h3>
            <ul className="space-y-1">
              <li>Contact Us</li>
              <li>About Us</li>
              <li>Careers</li>
              <li>Flipkart Stories</li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-400 font-semibold mb-3">Help</h3>
            <ul className="space-y-1">
              <li>Payments</li>
              <li>Shipping</li>
              <li>Cancellation & Returns</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-400 font-semibold mb-3">Consumer Policy</h3>
            <ul className="space-y-1">
              <li>Return Policy</li>
              <li>Terms Of Use</li>
              <li>Security</li>
              <li>Privacy</li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-400 font-semibold mb-3">Social</h3>
            <div className="flex flex-col space-y-1 mt-2">
              <a href="#" className="hover:text-blue-400">Facebook</a>
              <a href="#" className="hover:text-sky-400">Twitter</a>
              <a href="#" className="hover:text-pink-400">Instagram</a>
            </div>
          </div>
          <div className="hidden md:block text-xs text-gray-400 mt-4 md:mt-0">
            © 2025 Flipkart Clone<br></br> All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home