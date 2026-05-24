import commonApi from "./commonApi";
import base_url from "./base_url";

//login Api
export const loginApi = async(data)=>{
    return await commonApi(`${base_url}/login`,'POST',data)
}

//add user Api
export const createUserApi = async(data)=>{
    return await commonApi(`${base_url}/admin/create-user`,'POST',data)
}

//get user Api
export const getUserApi = async()=>{
    return await commonApi(`${base_url}/admin/get-users`,'GET')
}

//update userStatus Api
export const updateUserStatusApi = async(id,data)=>{
    return await commonApi(`${base_url}/admin/users/${id}/status`,'PATCH',data)
}

//get medicines Api
export const getMedicinesApi = async () => {
  return await commonApi(`${base_url}/get-medicines`, 'GET')
}

//add medicine Api
export const addMedicineApi = async (data) => {
  return await commonApi(`${base_url}/add-medicine`, 'POST', data)
}

//update medicine
export const updateMedicineApi = async (id, data) => {
  return await commonApi(`${base_url}/update-medicine/${id}`, 'PUT', data)
}

//delete medicine
export const deleteMedicineApi = async (id) => {
  return await commonApi(`${base_url}/delete-medicine/${id}`, 'DELETE')
}

//get suppliers
export const getSuppliersApi = async () => {
  return await commonApi(`${base_url}/get-suppliers`, 'GET')
}

//add supplier
export const addSupplierApi = async (data) => {
  return await commonApi(`${base_url}/add-supplier`, 'POST', data)
}

// --- SALES & BILLING ---
// search medicine
export const searchMedicineApi = async (query) => {
  return await commonApi(`${base_url}/search-medicine?q=${query}`, 'GET')
}

// create bill
export const createBillApi = async (data) => {
  return await commonApi(`${base_url}/create-bill`, 'POST', data)
}

// get sales history
export const getSalesHistoryApi = async (startDate, endDate) => {
  let url = `${base_url}/sales-history`
  if (startDate && endDate) {
    url += `?startDate=${startDate}&endDate=${endDate}`
  }
  return await commonApi(url, 'GET')
}

// //DASHBOARD 
// export const getDashboardSummaryApi  = () =>
//   commonApi(`${base_url}/dashboard/summary`,'GET')

// export const getDailySalesApi        = () =>
//   commonApi(`${base_url}/dashboard/daily-sales`,'GET')

// export const getMonthlyRevenueApi    = () =>
//   commonApi(`${base_url}/dashboard/monthly-revenue`,'GET')

// export const getLowStockApi          = () =>
//   commonApi(`${base_url}/dashboard/low-stock`, 'GET')

// export const getExpiringSoonApi      = () =>
//   commonApi(`${base_url}/dashboard/expiring-soon`,'GET')

// export const getTopSellingApi        = () =>
//   commonApi(`${base_url}/dashboard/top-selling`, 'GET')

// --- RETURNS & REFUNDS ---
// create return
export const createReturnApi = async (data) => {
  return await commonApi(`${base_url}/returns`, 'POST', data)
}

// get all returns (admin)
export const getAllReturnsApi = async () => {
  return await commonApi(`${base_url}/returns`, 'GET')
}

// get return details by bill
export const getReturnDetailsByBillApi = async (billId) => {
  return await commonApi(`${base_url}/returns/bill/${billId}`, 'GET')
}

// approve return
export const approveReturnApi = async (returnId) => {
  return await commonApi(`${base_url}/returns/${returnId}/approve`, 'PUT', {})
}

// reject return
export const rejectReturnApi = async (returnId, actionNotes) => {
  return await commonApi(`${base_url}/returns/${returnId}/reject`, 'PUT', { actionNotes })
}
