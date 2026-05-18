import { useState } from "react";
import axios from "axios";

export default function Announcements() {

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const createAnnouncement = async () => {

    try {

      await axios.post(
        "https://1xplus-backend.onrender.com/api/announcements/create",
        {
          title,
          message,
        }
      );

      alert("Announcement Created ✅");

      setTitle("");
      setMessage("");

    } catch (error) {

      console.log(error);
      alert("Failed to create announcement ❌");

    }

  };

  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Announcements
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-md max-w-2xl">

        <input
          type="text"
          placeholder="Announcement Title"
          className="w-full border p-4 rounded-xl mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Announcement Message"
          className="w-full border p-4 rounded-xl mb-6 h-40"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={createAnnouncement}
          className="bg-blue-600 text-white px-8 py-4 rounded-xl"
        >
          Publish Announcement
        </button>

      </div>

    </div>

  );

}