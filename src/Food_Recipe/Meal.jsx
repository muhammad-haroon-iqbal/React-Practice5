import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import "./Meal.css";
const Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState("chinese");
  const [inputData, setInputData] = useState("");

  useEffect(() => {
    const fetchDataFromApi = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json();
      //   console.log(data.meals);
      setMealData(data.meals);
    };
    fetchDataFromApi();
  }, [area]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const api = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
    );
    const data = await api.json();
    console.log("search data = ", data.meals);
    setMealData(data.meals);

    setInputData("");
  };

  return (
    <>
      <div className="mx-auto text-center">
        <Button
          variant="outline-primary"
          className="m-2"
          onClick={() => setArea("Indian")}
        >
          Indian
        </Button>
        <Button
          variant="outline-secondary"
          className="m-2"
          onClick={() => setArea("Canadian")}
        >
          Canadian
        </Button>
        <Button
          variant="outline-success"
          className="m-2"
          onClick={() => setArea("American")}
        >
          American
        </Button>
        <Button
          variant="outline-warning"
          className="m-2"
          onClick={() => setArea("Thai")}
        >
          Thai
        </Button>
        <Button
          variant="outline-danger"
          className="m-2"
          onClick={() => setArea("Chinese")}
        >
          Chinese
        </Button>
        <Button
          variant="outline-info"
          className="m-2"
          onClick={() => setArea("British")}
        >
          British
        </Button>
        <Button
          variant="outline-primary"
          className="m-2"
          onClick={() => setArea("Russian")}
        >
          Russian
        </Button>
        <Button
          variant="outline-dark"
          className="m-2"
          onClick={() => setArea("Italian")}
        >
          Italian
        </Button>
        <Button
          variant="outline-info"
          className="m-2"
          onClick={() => setArea("French")}
        >
          French
        </Button>
      </div>
      <form onSubmit={handleSearch} className="text-center my-3">
        <input
          placeholder="Search for a meal..."
          onChange={(e) => setInputData(e.target.value)}
          type="text"
        />
      </form>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        {mealData.map((data) => (
          <div key={data.idMeal} style={{ textAlign: "center" }}>
            <div>
              <img
                src={data.strMealThumb}
                alt={data.strMeal}
                style={{
                  width: "220px",
                  borderRadius: "10px",
                  border: "2px solid blue",
                }}
              />
            </div>
            <h5>{data.strMeal}</h5>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meal;
