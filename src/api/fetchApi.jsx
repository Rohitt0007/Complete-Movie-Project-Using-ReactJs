import React from "react";

const fetchApi = async () => {
  try {
    const response = await fetch(
      "https://www.omdbapi.com/?s=batman&apikey=e74d2ebd",
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
  }
};

export default fetchApi;

