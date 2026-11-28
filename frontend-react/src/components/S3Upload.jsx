import React, { useState } from "react";
import axios from "axios";

const CF_ENDPOINT = "https://dvdn2qafzscts.cloudfront.net";

function S3Upload() {
  const [file, setFile] = useState([]);
  const [curFile, setCurFile] = useState("");

  async function upload() {
    let fileName = file.name;
    let fileType = file.type;
    console.log(CF_ENDPOINT + "/" + fileName);
    setCurFile(fileName);

    try {
      const resp = await axios.get(
        `http://localhost:3000/generate?fileName=${fileName}&fileType=${fileType}`
      );
      const url = resp.data.url;
      console.log(url);

      const uploadResp = await axios.put(url, file, {
        headers: {
          "Content-Type": fileType,
        },
      });
      console.log(uploadResp);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="mt-4 text-3xl">Upload a photo</div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button
        className="bg-green-600 hover:bg-green-500 rounded-xl text-white p-2"
        onClick={upload}
      >
        Upload
      </button>
      <img
        className="border-2 w-48"
        src={CF_ENDPOINT + "/" + curFile}
        alt="img"
      />
    </div>
  );
}

export default S3Upload;
