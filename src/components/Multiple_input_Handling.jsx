import React from "react";

const Multiple_input_Handling = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    age: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    setFormData({
      name: "",
      email: "",
      password: "",
      age: "",
      phone: "",
    });
  };

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <div>
          Name:{" "}
          <input
            type="text"
            value={formData.name}
            onChange={handleChange}
            name="name"
          />
        </div>
        <div>
          Email:{" "}
          <input
            type="email"
            value={formData.email}
            onChange={handleChange}
            name="email"
          />
        </div>
        <div>
          Password:{" "}
          <input
            type="password"
            value={formData.password}
            onChange={handleChange}
            name="password"
          />
        </div>
        <div>
          Age:{" "}
          <input
            type="number"
            value={formData.age}
            onChange={handleChange}
            name="age"
          />
        </div>
        <div>
          Phone:{" "}
          <input
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            name="phone"
          />
        </div>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
};

export default Multiple_input_Handling;
