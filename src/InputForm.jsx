import React, { useState } from "react";

const InputForm = () => {
  const [farmer, setFarmer] = useState({ name: "", village: "", mobile: "" });
  const handleChange = (e) => {
    setFarmer({ ...farmer, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: farmer.name,
        village: farmer.village,
        mobile: farmer.mobile,
      };
      const res = await fetch("http://localhost:3000/api/farmers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        console.log("Error occured..!");
        alert("Error", res.message);
      }
      const data=await res.json();
      console.log("Generated Successfully. ");
      alert(data.message);
    } catch (error) {
      console.log("Error:", error.message);
      alert(error.message);
    }
  };
  return (
    <>
      <div>
        <form action="" method="post" onSubmit={handleSubmit}>
          <input
            type="text"
            name="village"
            value={farmer.village}
            onChange={handleChange}
            placeholder="Village"
          />
          <input
            type="text"
            name="name"
            value={farmer.name}
            onChange={handleChange}
            placeholder="Farmer Name"
          />
          <input
            type="text"
            name="mobile"
            value={farmer.mobile}
            onChange={handleChange}
            placeholder="Mobile No."
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default InputForm;
