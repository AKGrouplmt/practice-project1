import React from 'react'
import Card from './components/Card'

const App = () => {

const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
    brandName: "Amazon",
    postDate: "5 days ago",
    position: "Software Developer",
    tags: ["Full Time", "Senior Level"],
    pay: "$120/hour",
    location: "Mumbai, India"
  },
  {
    id: 2,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdzsswQ3sUvEOkUla0zzkqRXNELkmf7TJYeynUXE_hCg&s=10",
    brandName: "Meta",
    postDate: "2 weeks ago",
    position: "UI/UX Designer",
    tags: ["Part Time", "Mid Level"],
    pay: "$90/hour",
    location: "Bangalore, India"
  },
  {
    id: 3,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBBHEXuYnMP_d1Ni4TmQ48wv7G50wFgxh77LUt83lSYg&s=10",
    brandName: "Google",
    postDate: "1 day ago",
    position: "Frontend Developer",
    tags: ["Full Time", "Junior Level"],
    pay: "$100/hour",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10",
    brandName: "Microsoft",
    postDate: "3 days ago",
    position: "Backend Developer",
    tags: ["Full Time", "Senior Level"],
    pay: "$110/hour",
    location: "Pune, India"
  },
  {
    id: 5,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoMznz1zJ3fNTFggg26u-HrG1L7P1uQHJ4uqv7cishUA&s=10",
    brandName: "Netflix",
    postDate: "1 week ago",
    position: "Product Designer",
    tags: ["Part Time", "Mid Level"],
    pay: "$85/hour",
    location: "Delhi, India"
  },
  {
    id: 6,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRduZVNLg_kNGvgZhtdv15W3OLpOKwMUPlEp-PD-yQXHA&s=10",
    brandName: "Apple",
    postDate: "4 days ago",
    position: "iOS Developer",
    tags: ["Full Time", "Senior Level"],
    pay: "$125/hour",
    location: "Mumbai, India"
  },
  {
    id: 7,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT4Etwn9YseNZjBn99AHtkQXAkeDoT7UKtSsRUVz0ldA&s=10",
    brandName: "Spotify",
    postDate: "2 days ago",
    position: "Data Analyst",
    tags: ["Remote", "Junior Level"],
    pay: "$75/hour",
    location: "Remote, India"
  },
  {
    id: 8,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
    brandName: "Adobe",
    postDate: "6 days ago",
    position: "Graphic Designer",
    tags: ["Full Time", "Mid Level"],
    pay: "$80/hour",
    location: "Chennai, India"
  },
  {
    id: 9,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq7DcYnHS8qNNLtjecc_ymXKCMTQp9-wJRKZnjbgQ5fA&s=10",
    brandName: "Tesla",
    postDate: "3 weeks ago",
    position: "Python Developer",
    tags: ["Contract", "Senior Level"],
    pay: "$105/hour",
    location: "Pune, India"
  },
  {
    id: 10,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Hb7_ZNv0s3GQqLy23bHodIvUSLPFkfvqtP3c-4JBMg&s=10",
    brandName: "Airbnb",
    postDate: "1 week ago",
    position: "UX Researcher",
    tags: ["Part Time", "Mid Level"],
    pay: "$95/hour",
    location: "Bangalore, India"
  }
];
console.log(jobOpenings);


  return (
   
      <div className="parent">
        {jobOpenings.map(function(elem){

          return <Card company={elem.brandName} postDate={elem.postDate} position={elem.position} tags={elem.tags} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo} />
;


        })}
      
      </div>
  )
}

export default App
