import { useEffect, useState } from "react";
import axios from "axios";

export default function ManageApprovals() {

  const [labs, setLabs] =
    useState([]);

  // FETCH LABS

  const fetchLabs = async () => {

    try {

      const res =
        await axios.get(

          "https://onexplus-backend-1.onrender.com/api/admin/labs"

        );

      setLabs(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchLabs();

  }, []);

  // APPROVE LAB

  const approveLab = async (
    id
  ) => {

    try {

      await axios.put(

        `https://onexplus-backend-1.onrender.com/api/admin/approve-lab/${id}`

      );

      alert(
        "Lab Approved ✅"
      );

      fetchLabs();

    } catch (error) {

      console.log(error);

    }

  };

  // BLOCK LAB

  const blockLab = async (
    id
  ) => {

    try {

      await axios.put(

        `https://onexplus-backend-1.onrender.com/api/admin/block-lab/${id}`

      );

      alert(
        "Lab Blocked ❌"
      );

      fetchLabs();

    } catch (error) {

      console.log(error);

    }

  };

  // UNBLOCK LAB

  const unblockLab = async (
    id
  ) => {

    try {

      await axios.put(

        `https://onexplus-backend-1.onrender.com/api/admin/unblock-lab/${id}`

      );

      alert(
        "Lab Unblocked ✅"
      );

      fetchLabs();

    } catch (error) {

      console.log(error);

    }

  };

  // DELETE LAB

  const deleteLab = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this lab?"
      );

    if (!confirmDelete)
      return;

    try {

      await axios.delete(

        `https://onexplus-backend-1.onrender.com/api/admin/delete-lab/${id}`

      );

      alert(
        "Lab Deleted"
      );

      fetchLabs();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="p-10">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold">

            Manage Approvals

          </h1>

          <p className="text-gray-500 mt-2 text-lg">

            Manage all registered pathology labs

          </p>

        </div>

      </div>

      {/* TABLE */}

      <div className="bg-white rounded-3xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-5 text-left">
                Lab Name
              </th>

              <th className="p-5 text-left">
                Owner
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                License
              </th>

              <th className="p-5 text-left">
                Status
              </th>

              <th className="p-5 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {labs.map((lab) => (

              <tr
                key={lab._id}
                className="border-t"
              >

                <td className="p-5 font-semibold">

                  {lab.labName}

                </td>

                <td className="p-5">

                  {lab.ownerName}

                </td>

                <td className="p-5">

                  {lab.email}

                </td>

                <td className="p-5 text-sm text-gray-600">

                  {lab.licenseKey ||
                    "Not Generated"}

                </td>

                {/* STATUS */}

                <td className="p-5">

                  {lab.status ===
                  "active" ? (

                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">

                      Active

                    </span>

                  ) : lab.status ===
                    "blocked" ? (

                    <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">

                      Blocked

                    </span>

                  ) : (

                    <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">

                      Pending

                    </span>

                  )}

                </td>

                {/* ACTIONS */}

                <td className="p-5 flex gap-3 flex-wrap">

                  {lab.status ===
                    "pending" && (

                    <button
                      onClick={() =>
                        approveLab(
                          lab._id
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl"
                    >

                      Approve

                    </button>

                  )}

                  {lab.status ===
                  "blocked" ? (

                    <button
                      onClick={() =>
                        unblockLab(
                          lab._id
                        )
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl"
                    >

                      Unblock

                    </button>

                  ) : (

                    <button
                      onClick={() =>
                        blockLab(
                          lab._id
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
                    >

                      Block

                    </button>

                  )}

                  <button
                    onClick={() =>
                      deleteLab(
                        lab._id
                      )
                    }
                    className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-xl"
                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}