const db = require('../helpers/database');

//get a single article by its id  
exports.getById = async function getById (id) {
  let query = "SELECT * FROM orderr WHERE order_id = ?";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}

exports.getAll = async function getAll (page, limit, order) {
  let query = "SELECT * FROM orderr;";
  let data = await db.run_query(query);
  return data;
}

//create a new article in the database
exports.add = async function add (order) {
  let query = "INSERT INTO orderr SET ?";
  let data = await db.run_query(query, order);
  return data;
}

//create a new article in the database
// exports.update = async function update (id, book) {
//   let query = "UPDATE book SET ? WHERE book_id = ?;";
//   // let values = [book, book.ID]
//   let data = await db.run_query(query, [book,id]);
//   return data;
// }

//create a new article in the database
// exports.update = async function update (id) {
//   const query = "UPDATE users SET? WHERE user_id = ?;";
//   const values = [id];
//   const data = await db.run_query(query, values);
//   return data;
// }

// exports.update = async function update (order, id) {
//   const query = "UPDATE orderr SET? WHERE order_id = ?;";
//   const values = [order, orderid];
//   const data = await db.run_query (query,values);
//   return data;
// }

exports.update = async function update (order) {
  let query = "UPDATE orderr SET? WHERE order_id = ?;";
  let values = [order, order.order_id];
  let data = await db.run_query (query,values);
  return data;
}

exports.delById = async function delById (id) {
  let query = "DELETE FROM orderr WHERE order_id =?;";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}

// exports.findByUsername = async function getByUsername(username)
// {
//     const query = "SELECT * FROM users WHERE first_name = ?;";
//     const user = await db.run_query(query, username);
//     return user;
// }
