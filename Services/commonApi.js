import axios from 'axios'

const commonApi = async (reqUrl, reqMethod, reqData, reqHeader) => {
  const token = sessionStorage.getItem('token')

  const config = {
    url: reqUrl,
    method: reqMethod,
    data: reqData,
    headers: reqHeader
      ? reqHeader
      : {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        }
  }

  try {
    const res = await axios(config)
    return res.data   
  } 
  catch (err) {
  console.log('Status:', err?.response?.status)
  console.log('Message:', err?.response?.data)
  console.log('Full error:', err)
  return {
    success: false,
    message: err?.response?.data?.message || "API Error"
  }
}
}

export default commonApi