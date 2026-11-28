import React, { useEffect, useState } from "react";
import axios from "axios";

const API_ENDPOINT = "https://xrpnxzst22.execute-api.us-east-1.amazonaws.com";

function Test() {
  const [msg, setMsg] = useState("");
  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const resp = await axios.get(API_ENDPOINT + "/v2/test");
    console.log(resp);
    setMsg(resp.data.msg);
  }

  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl">Test</div>
      <div className="">{msg}</div>
    </div>
  );
}

export default Test;
