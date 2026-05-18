import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

  const [labs, setLabs] = useState([]);

  const [title, setTitle] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [subscriptionData,
    setSubscriptionData] =
      useState({});

  const API =
    import.meta.env.VITE_API_URL ||

    "https://onexplus-backend-1.onrender.com";

  // ===================================
  // FETCH LABS
  // ===================================

  useEffect(() => {

    fetchLabs();

  }, []);

  const fetchLabs = async () => {

    try {

      const res = await axios.get(

        `${API}/api/admin/labs`

      );

      if (
        Array.isArray(res.data)
      ) {

        setLabs(res.data);

      } else if (

        Array.isArray(
          res.data.labs
        )

      ) {

        setLabs(
          res.data.labs
        );

      } else {

        setLabs([]);

      }

    } catch (error) {

      console.log(error);

      setLabs([]);

    }

  };

  // ===================================
  // APPROVE LAB
  // ===================================

  const approveLab =
    async (id) => {

      try {

        await axios.put(

          `${API}/api/admin/approve-lab/${id}`

        );

        alert(
          "Lab Approved ✅"
        );

        fetchLabs();

      } catch (error) {

        console.log(error);

      }

    };

  // ===================================
  // BLOCK LAB
  // ===================================

  const blockLab =
    async (id) => {

      try {

        await axios.put(

          `${API}/api/admin/block-lab/${id}`

        );

        alert(
          "Lab Blocked ❌"
        );

        fetchLabs();

      } catch (error) {

        console.log(error);

      }

    };

  // ===================================
  // RESET DEVICE
  // ===================================

  const resetDevice =
    async (id) => {

      try {

        await axios.put(

          `${API}/api/admin/reset-device/${id}`

        );

        alert(
          "Devices Reset ✅"
        );

        fetchLabs();

      } catch (error) {

        console.log(error);

      }

    };

  // ===================================
  // DELETE LAB
  // ===================================

  const deleteLab =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete this lab?"
        );

      if (!confirmDelete)
        return;

      try {

        await axios.delete(

          `${API}/api/admin/delete-lab/${id}`

        );

        alert(
          "Lab Deleted ❌"
        );

        fetchLabs();

      } catch (error) {

        console.log(error);

      }

    };

  // ===================================
  // SUBSCRIPTION INPUT
  // ===================================

  const handleSubscriptionChange = (

    id,
    field,
    value

  ) => {

    setSubscriptionData((prev) => ({

      ...prev,

      [id]: {

        ...prev[id],

        [field]: value,

      },

    }));

  };

  // ===================================
  // UPDATE SUBSCRIPTION
  // ===================================

  const updateSubscription =
    async (id) => {

      try {

        const data =
          subscriptionData[id];

        await axios.put(

          `${API}/api/admin/update-subscription/${id}`,

          data

        );

        alert(
          "Subscription Updated ✅"
        );

        fetchLabs();

      } catch (error) {

        console.log(error);

      }

    };

  // ===================================
  // CREATE ANNOUNCEMENT
  // ===================================

  const createAnnouncement =
    async () => {

      try {

        await axios.post(

          `${API}/api/announcements/create`,

          {
            title,
            message,
          }

        );

        alert(
          "Announcement Created ✅"
        );

        setTitle("");
        setMessage("");

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}

      <div className="bg-white rounded-3xl p-8 shadow">

        <h1 className="text-5xl font-black text-blue-600">

          1XPLUS Admin Panel

        </h1>

        <p className="text-gray-500 mt-3 text-lg">

          SaaS License & Subscription Management

        </p>

      </div>

      {/* ANNOUNCEMENTS */}

      <div className="bg-white rounded-3xl p-8 shadow mt-8">

        <h2 className="text-3xl font-bold mb-6">

          Create Announcement

        </h2>

        <div className="grid gap-4">

          <input
            type="text"
            placeholder="Announcement Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          />

          <textarea
            placeholder="Announcement Message"
            value={message}
            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }
            className="border p-4 rounded-xl h-32"
          />

          <button
            onClick={
              createAnnouncement
            }
            className="bg-blue-600 text-white py-4 rounded-xl font-bold"
          >

            Send Announcement

          </button>

        </div>

      </div>

      {/* LAB TABLE */}

      <div className="bg-white rounded-3xl p-8 shadow mt-8 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Lab
              </th>

              <th className="p-4 text-left">
                License
              </th>

              <th className="p-4 text-left">
                Plan
              </th>

              <th className="p-4 text-left">
                Devices
              </th>

              <th className="p-4 text-left">
                Expiry
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {Array.isArray(labs) &&
              labs.map((lab) => (

              <tr
                key={lab._id}
                className="border-b align-top"
              >

                <td className="p-4">

                  <div className="font-bold">

                    {lab.labName}

                  </div>

                  <div className="text-sm text-gray-500">

                    {lab.email}

                  </div>

                </td>

                <td className="p-4 text-sm">

                  {lab.licenseKey ||
                    "N/A"}

                </td>

                <td className="p-4 capitalize">

                  {lab.planType}

                </td>

                <td className="p-4">

                  {lab.devices?.length || 0}
                  /
                  {lab.maxDevices}

                </td>

                <td className="p-4 text-sm">

                  {lab.expiryDate

                    ? new Date(
                        lab.expiryDate
                      ).toLocaleDateString()

                    : "N/A"}

                </td>

                <td className="p-4">

                  <span
                    className={`px-4 py-2 rounded-xl text-white text-sm
                    ${
                      lab.status ===
                      "active"

                        ? "bg-green-600"

                        : lab.status ===
                          "blocked"

                        ? "bg-red-600"

                        : "bg-yellow-500"
                    }
                    `}
                  >

                    {lab.status}

                  </span>

                </td>

                <td className="p-4">

                  <div className="flex flex-wrap gap-2">

                    {lab.status !==
                    "active" ? (

                      <button

                        onClick={() =>
                          approveLab(
                            lab._id
                          )
                        }

                        className="bg-green-600 text-white px-4 py-2 rounded-xl"
                      >

                        Approve

                      </button>

                    ) : (

                      <button

                        onClick={() =>
                          blockLab(
                            lab._id
                          )
                        }

                        className="bg-red-600 text-white px-4 py-2 rounded-xl"
                      >

                        Block

                      </button>

                    )}

                    <button

                      onClick={() =>
                        resetDevice(
                          lab._id
                        )
                      }

                      className="bg-orange-500 text-white px-4 py-2 rounded-xl"
                    >

                      Reset Device

                    </button>

                    <button

                      onClick={() =>
                        deleteLab(
                          lab._id
                        )
                      }

                      className="bg-black text-white px-4 py-2 rounded-xl"
                    >

                      Delete

                    </button>

                  </div>

                  {/* SUBSCRIPTION PANEL */}

                  <div className="mt-4 flex flex-col gap-2">

                    <select

                      onChange={(e) =>

                        handleSubscriptionChange(

                          lab._id,

                          "planType",

                          e.target.value

                        )

                      }

                      className="border p-2 rounded-lg"
                    >

                      <option value="">
                        Select Plan
                      </option>

                      <option value="starter">
                        Starter
                      </option>

                      <option value="professional">
                        Professional
                      </option>

                      <option value="enterprise">
                        Enterprise
                      </option>

                    </select>

                    <input
                      type="number"
                      placeholder="Max Devices"

                      onChange={(e) =>

                        handleSubscriptionChange(

                          lab._id,

                          "maxDevices",

                          e.target.value

                        )

                      }

                      className="border p-2 rounded-lg"
                    />

                    <input
                      type="date"

                      onChange={(e) =>

                        handleSubscriptionChange(

                          lab._id,

                          "expiryDate",

                          e.target.value

                        )

                      }

                      className="border p-2 rounded-lg"
                    />

                    <button

                      onClick={() =>
                        updateSubscription(
                          lab._id
                        )
                      }

                      className="bg-blue-600 text-white p-2 rounded-lg"
                    >

                      Update Subscription

                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}