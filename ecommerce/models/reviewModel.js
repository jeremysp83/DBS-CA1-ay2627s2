const { query } = require("../config/database");

const getEligible = async (id) =>{
  const result = await query("select * from getEligible($1)", [id])
  return result.rows
}