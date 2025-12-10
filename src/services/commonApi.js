import axios from "axios"

export const commonApi = async(httpRequest, url, reqBody) => {

    const reConfig = {
        method:httpRequest,
        url,
        data:reqBody
    }

    return await axios(reConfig).then((res) => {
        return res
    }).catch((error)=>{
        return error
    })

}