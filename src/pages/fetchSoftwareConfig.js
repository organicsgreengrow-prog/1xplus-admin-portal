import axios from "axios";

export const fetchSoftwareConfig =
  async () => {

    try {

      const res =
        await axios.get(

          "https://onexplus-backend-1.onrender.com/api/software-config"

        );

      // SAVE CONFIG

      localStorage.setItem(

        "softwareConfig",

        JSON.stringify(
          res.data
        )

      );

      return res.data;

    } catch (error) {

      console.log(error);

    }

  };