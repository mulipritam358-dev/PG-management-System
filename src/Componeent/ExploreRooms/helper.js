import axios from "axios";
import { rooms } from "../../Redux/userSlice";

const fetchAllRooms = async (dispatch) => {
  try {
    const response = await axios.get("http://localhost:8081/api/admin/rooms", {
      withCredentials: true,
    });

    console.log("responce", response)

    dispatch(rooms(response.data));
  } catch (error) {
    console.log("err", error);
  }
};

export { fetchAllRooms };
