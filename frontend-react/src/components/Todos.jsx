import React, { useEffect, useState } from "react";
import axios from "axios";

const API_ENDPOINT = "https://qor794kd98.execute-api.us-east-1.amazonaws.com";

function Todos() {
  const [todo, setTodo] = useState("");

  useEffect(() => {
    getTodos();
  }, []);

  async function getTodos() {
    const resp = await axios.get(API_ENDPOINT + "/v1/tasks");
    console.log(resp);
  }
  return (
    <div className="flex flex-col gap-4 items-center my-4">
      <div className="text-3xl">Todos</div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          className="border-2 rounded text-2xl"
        />
        <button className="bg-blue-600 hover:bg-blue-500 p-2 text-xl rounded-xl text-white">
          Add
        </button>
        <button className="bg-gray-600 hover:opacity-90 rounded-xl p-2 text-xl text-white">
          Clear
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <div className=""></div>
      </div>
    </div>
  );
}

export default Todos;
