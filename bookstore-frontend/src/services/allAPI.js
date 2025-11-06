import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// 1. Register user API
export const registerUserAPI = async(reqBody) =>{
    return await commonAPI('POST', `${serverURL}/api/register`, reqBody, {})
}