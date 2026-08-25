import React from "react";

const GetMovieDetails = async ({params}) => {

  const id = atob(params.movieID)

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${id}&apikey=e74d2ebd`,
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
  }
};

export default GetMovieDetails;
