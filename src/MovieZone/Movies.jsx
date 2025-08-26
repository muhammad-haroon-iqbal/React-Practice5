import React, { useState } from "react";
import { movies } from "./data.js";
import Button from "react-bootstrap/Button";

const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCategory = (cat) => {
    const filteredMovies = movies.filter((data) => data.category === cat);
    setMovieList(filteredMovies);
  };

  return (
    <>
      <div className="my-3 mx-auto" style={{ textAlign: "center" }}>
        <Button
          variant="outline-primary"
          className="mx-3"
          onClick={() => setMovieList(movies)}
        >
          All
        </Button>

        <Button
          onClick={() => filterByCategory("Action")}
          variant="outline-primary"
          className="mx-3"
        >
          Action
        </Button>
        <Button
          onClick={() => filterByCategory("Thriller")}
          variant="outline-light"
          className="mx-3"
        >
          Thriller
        </Button>
        <Button
          onClick={() => filterByCategory("Animation")}
          variant="outline-info"
          className="mx-3"
        >
          Animation
        </Button>
        <Button
          onClick={() => filterByCategory("Horror")}
          variant="outline-danger"
          className="mx-3"
        >
          Horror
        </Button>
        <Button
          onClick={() => filterByCategory("Drama")}
          variant="outline-info"
          className="mx-3"
        >
          Drama
        </Button>
        <Button
          onClick={() => filterByCategory("Sci-Fi")}
          variant="outline-light"
          className="mx-3"
        >
          Sci - Fi
        </Button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          textAlign: "center",
          width: "1280px",
          margin: "2rem auto",
        }}
      >
        {movieList.map((data) => (
          <div
            key={data.id}
            style={{
              maxWidth: "250px",
              borderRadius: "10px",
              overflow: "hidden",
              padding: "1rem",
              textAlign: "center",
            }}
          >
            <div style={{ padding: "1rem" }} className="hover_effect">
              <img
                src={data.poster_path}
                alt={data.image}
                style={{
                  width: "200px",
                  borderRadius: "15px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
            <h5>{data.title}</h5>
            <p>Release Date: {data.release_date}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
