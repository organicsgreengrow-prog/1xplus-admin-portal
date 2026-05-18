import axios from "axios";

export const checkLabStatus =
  async () => {

    try {

      const lab =
        JSON.parse(
          localStorage.getItem(
            "lab"
          )
        );

      if (!lab) return false;

      const res =
        await axios.get(

          `https://onexplus-backend-1.onrender.com/api/labs/${lab._id}`

        );

      // BLOCK CHECK

      if (

        res.data.subscriptionStatus ===
        "blocked"

      ) {

        localStorage.clear();

        window.location.href =
          "/login";

      }

    } catch (error) {

      console.log(error);

    }

  };