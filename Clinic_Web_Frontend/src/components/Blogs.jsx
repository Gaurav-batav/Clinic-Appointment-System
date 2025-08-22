import React from "react";
import BlogCard from "../layouts/BlogCard";
import img1 from "../assets/img/blog1.jpg";
import img2 from "../assets/img/blog2.jpg";
import img3 from "../assets/img/blog3.jpg";
import img4 from "../assets/img/blog4.jpg";
import img5 from "../assets/img/blog5.jpg";
import img6 from "../assets/img/blog6.jpg";
import Navbar from "./Navbar";



const Blogs = () => {
  return (
    <>
    <Navbar />
    <div className=" blogsection min-h-screen flex flex-col justify-center lg:px-32 px-5 pt-24">
      <div className=" flex flex-col items-center lg:flex-row justify-between">
        <div>
          <h1 className="heading-blog heading text-center mt-5">
            Latest Post
          </h1>
          
        </div>
      </div>
      <div className=" my-8">
        <div className=" flex flex-wrap justify-center gap-5">
          <BlogCard 
          img={img1} 
          headlines="Unraveling the Mysteries of Sleep"
          description="Sleep is vital for physical health, mental clarity, and emotional well-being. It occurs in cycles of REM and non-REM stages, supporting memory, recovery, and dreaming.maintaining a regular sleep schedule, creating a  bedtime routine."
          />
          <BlogCard 
          img={img2} 
          headlines="The Heart-Healthy Diet"
          description="A heart-healthy diet focuses on whole grains, fruits, vegetables, lean proteins, and healthy fats in nuts and olive oil. It limits saturated fats, salt, and added sugars to reduce cholesterol and blood pressure. " 
          />
          <BlogCard 
          img={img3} 
          headlines=" Pediatric Vaccinations"
          description="Pediatric vaccinations protect children from serious diseases by building immunity safely and effectively. Vaccines prevent illnesses like measles, polio, and whooping cough, reducing health risks and preventing outbreaks."
           />
          <BlogCard 
          img={img4} 
          headlines="Navigating Mental Health"
          description="Mental health is essential for overall well-being, impacting thoughts, emotions, and behavior. It’s important to recognize signs of mental health struggles, such as anxiety, depression, or stress.Seeking support from professionals."
           />
          <BlogCard 
          img={img5} 
          headlines="The Importance of Regular Exercise" 
          description="Regular exercise is essential for physical health, mental well-being, and disease prevention. It supports heart health, weight management, and mood, reducing the risk of chronic conditions like diabetes and hypertension."
          />
          <BlogCard 
          img={img6} 
          headlines="Skin Health"
          description="Skin health is essential for protection, sensation, and temperature regulation. It requires proper care, including cleansing, moisturizing, and sun protection, to prevent damage and maintain a healthy appearance."
          />
        </div>
      </div>
    </div>
    </>
  );
};

export default Blogs;
