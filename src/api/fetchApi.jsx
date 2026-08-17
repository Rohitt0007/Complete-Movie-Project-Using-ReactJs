import React from "react";

const fetchApi = async () => {
  try {
    const response = await fetch(
      "http://www.omdbapi.com/?s=batman&apikey=e74d2ebd",
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
  }
};

export default fetchApi;

// import React from 'react'

// import axios from "axios";


// const fetchApi = async () => {

//   const API = "http://www.omdbapi.com/?s=batman&apikey=e74d2ebd";

//   const res = await axios.get(API)

//   return (
//     <div>fetchApi</div>
//   )
// }

// export default fetchApi
