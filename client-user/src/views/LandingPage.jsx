import React from "react";
import Navbar from "../Components/Navbar";
import Slider from "../Components/Slider/Slider";
import Pic1 from "../assets/img10.jpeg";
import Pic2 from "../assets/img11.jpeg";
import Pic3 from "../assets/img12.jpeg";
import Pic4 from "../assets/img13.jpg";
function LandingPage() {
  return (
    <div className="bg-gray-200">
      <Navbar />
      <Slider />
      <div className="text-center mt-10">
        <p className="text-5xl text-yellow-800 font-semibold">Our Offers</p>
      </div>

      <div className="flex gap-20 justify-center mt-20">
        <div className="bg-amber-200 w-[400px] h-[400px]">
          <img src={Pic1} alt=""></img>
        </div>
        <div className="bg-amber-200 w-[400px] h-[400px]">
          <img src={Pic2} alt=""></img>
        </div>
        <div className="bg-amber-200 w-[400px] h-[400px]">
          <img src={Pic3} alt=""></img>
        </div>
      </div>
      <div className="flex gap-20 justify-center">
        <div className="bg-gray-200 w-[400px] h-[100px]">
          <h1
            style={{
              textAlign: "center",
              fontSize: "24px",
              fontWeight: "bold",
              marginTop: "15px",
            }}
          >
            Doodle and Solve The Mistery
          </h1>
          <p style={{ textAlign: "center", fontSize: "20px" }}>
            Get ready to be our little Shiro..
          </p>
        </div>
        <div className="bg-gray-200 w-[400px] h-[100px]">
          <h1
            style={{
              textAlign: "center",
              fontSize: "24px",
              fontWeight: "bold",
              marginTop: "15px",
            }}
          >
            Doodle and Solve The Mistery
          </h1>
          <p style={{ textAlign: "center", fontSize: "20px" }}>
            Get ready to be our little Shiro..
          </p>
        </div>
        <div className="bg-gray-200 w-[400px] h-[100px]">
          <h1
            style={{
              textAlign: "center",
              fontSize: "24px",
              fontWeight: "bold",
              marginTop: "15px",
            }}
          >
            Doodle and Solve The Mistery
          </h1>
          <p style={{ textAlign: "center", fontSize: "20px" }}>
            Get ready to be our little Shiro..
          </p>
        </div>
      </div>

      <div className="text-center mt-10">
        <p className="text-5xl text-yellow-800 font-semibold">Our Service</p>
      </div>

      <div className="flex justify-center mt-10">
        <div className="bg-amber-300 w-[400px] h-[400px]">
          <img src={Pic4} alt=""></img>
        </div>
        <div className="bg-red-300 w-[400px] h-[400px]">
          <img src={Pic4} alt=""></img>
        </div>
        <div className="bg-blue-300 w-[400px] h-[400px]">
          <img src={Pic4} alt=""></img>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="bg-gray-200 w-[400px] h-[200px]">
          <p style={{ textAlign: "center" }}>
            Treat your friends and family to the Fresh & Fun Japanese Food
            Authentic with sushi catering by Shiro Sushi.
          </p>{" "}
          <p style={{ textAlign: "center" }}>
            Invite us to your next event and we will cater our food experience
            to you, your friends and family! Whether its for birthday party,
            corporate event or school carnival, Shiro Sushi Catering Program has
            ready to serve you. For any inquiries please contact
          </p>
        </div>
        <div className="bg-gray-200 w-[400px] h-[200px]">
          <p style={{ textAlign: "center" }}>
            Treat your friends and family to the Fresh & Fun Japanese Food
            Authentic with sushi catering by Shiro Sushi.
          </p>{" "}
          <p style={{ textAlign: "center" }}>
            Invite us to your next event and we will cater our food experience
            to you, your friends and family! Whether its for birthday party,
            corporate event or school carnival, Shiro Sushi Catering Program has
            ready to serve you. For any inquiries please contact
          </p>
        </div>
        <div className="bg-gray-200 w-[400px] h-[200px]">
          <p style={{ textAlign: "center" }}>
            Treat your friends and family to the Fresh & Fun Japanese Food
            Authentic with sushi catering by Shiro Sushi.
          </p>{" "}
          <p style={{ textAlign: "center" }}>
            Invite us to your next event and we will cater our food experience
            to you, your friends and family! Whether its for birthday party,
            corporate event or school carnival, Shiro Sushi Catering Program has
            ready to serve you. For any inquiries please contact
          </p>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
