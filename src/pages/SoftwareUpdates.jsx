import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

export default function SoftwareUpdates() {

  const [updates, setUpdates] =
    useState([]);

  const [formData, setFormData] =
    useState({

      version: "",
      title: "",
      description: "",
      downloadUrl: "",
      mandatory: false,

    });

  // ========================================
  // FETCH ALL UPDATES
  // ========================================

  const fetchUpdates =
    async () => {

      try {

        const res =
          await axios.get(

            "https://onexplus-backend-1.onrender.com/api/software-updates/all"

          );

        setUpdates(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    fetchUpdates();

  }, []);

  // ========================================
  // HANDLE INPUT
  // ========================================

  const handleChange = (e) => {

    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData({

      ...formData,

      [name]:

        type === "checkbox"

          ? checked

          : value,

    });

  };

  // ========================================
  // CREATE UPDATE
  // ========================================

  const createUpdate =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(

          "https://onexplus-backend-1.onrender.com/api/software-updates/create",

          formData

        );

        alert(
          "Update Published Successfully 🚀"
        );

        setFormData({

          version: "",
          title: "",
          description: "",
          downloadUrl: "",
          mandatory: false,

        });

        fetchUpdates();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="p-8">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-5xl font-black text-blue-600">

          Software Updates

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          Manage live software updates

        </p>

      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

        <h2 className="text-2xl font-bold mb-6">

          Publish New Update

        </h2>

        <form
          onSubmit={createUpdate}
          className="space-y-5"
        >

          <input
            type="text"
            name="version"
            placeholder="Version (example: 1.0.1)"
            value={formData.version}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <input
            type="text"
            name="title"
            placeholder="Update Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <textarea
            name="description"
            placeholder="Update Description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            className="w-full border p-4 rounded-2xl"
            required
          />

          <input
            type="text"
            name="downloadUrl"
            placeholder="Download URL"
            value={formData.downloadUrl}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              name="mandatory"
              checked={formData.mandatory}
              onChange={handleChange}
            />

            Mandatory Update

          </label>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
          >

            Publish Update 🚀

          </button>

        </form>

      </div>

      {/* UPDATE LIST */}

      <div className="space-y-5">

        {updates.map((update) => (

          <div
            key={update._id}
            className="bg-white rounded-3xl shadow-lg p-6"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-2xl font-bold">

                  Version {update.version}

                </h2>

                <p className="text-blue-600 font-semibold mt-2 text-lg">

                  {update.title}

                </p>

                <p className="text-gray-600 mt-3">

                  {update.description}

                </p>

                {update.mandatory && (

                  <span className="inline-block mt-4 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-bold">

                    Mandatory Update

                  </span>

                )}

              </div>

              <a
                href={update.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl"
              >

                Download

              </a>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}