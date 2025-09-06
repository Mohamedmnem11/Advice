import { render } from "@testing-library/react";
import { useState, useEffect } from "react";

function Advise() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  const fetchAdvice=()=>{
fetch('https://api.adviceslip.com/advice')
      .then((response) => response.json())
      .then((data) => {
        setContent(data.slip); 
        setLoading(false); 
      })
      .catch((error) => {
        console.error("Error fetching advice:", error);
        setError("Failed to load advice");
        setLoading(false);
      });
  }
  useEffect(() => {
    fetchAdvice()
  }, []);

  if (loading) return <h2>Loading...</h2>;
//   if (error) return <h2>{error}</h2>;

  return (
    <>



   <div className="card text-center w-50 m-auto my-5 ">
 
      <div className="card-ody p-4">

             <h3 className=" accordion-collapse">Advice</h3>
             <p className="card-text alert alert-success  p-2"> {content?.advice || "No advice available"}</p>
             <button  className="btn btn-primary" onClick={fetchAdvice}>Give me  other advice </button>
       </div>
  
</div>
      
     
    </>
  );
}

export default Advise; 