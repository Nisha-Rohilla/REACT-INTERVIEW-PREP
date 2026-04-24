import { use } from "react";
import ReuseComLoop from "./ReuseComLoop";

const MapFunc = () => {
  const userData = [
    {
      name: "Nisha",
      id: 1,
      age: 26,
      email: "nisha@test.com",
    },
    {
      name: "Nikhil",
      id: 2,
      age: 36,
      email: "nikhil@test.com",
    },
    {
      name: "Komal",
      id: 3,
      age: 31,
      email: "komal@test.com",
    },
    {
      name: "Ritu",
      id: 4,
      age: 39,
      email: "ritu@test.com",
    },
    {
      name: "Happy",
      id: 5,
      age: 24,
      email: "happy@test.com",
    },
    {
      name: "Kanchan",
      id: 6,
      age: 34,
      email: "kanchanc@test.com",
    },
  ];
  return (
    <>
      Loop in JSX with map Function
      {/* <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Id</th>
            <th>Age</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => {
           return( <tr>
              <td>{user.name}</td>
              <td>{user.id}</td>
              <td>{user.age}</td>
              <td>{user.email}</td>
            </tr>)
          })}
        </tbody>
      </table> */}
        <div border="1">
            {userData.map((user)=>(
        <ReuseComLoop data={user} />
      ))}
        </div>
      
    </>
  );
};

export default MapFunc;
