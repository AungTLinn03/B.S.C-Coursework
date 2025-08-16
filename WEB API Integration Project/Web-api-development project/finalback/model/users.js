const db = require('../helpers/database');

//get a single article by its id  
exports.getById = async function getById (id) {
  let query = "SELECT * FROM users WHERE user_id = ?";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}

exports.getAll = async function getAll (page, limit, order) {
  let query = "SELECT * FROM users;";
  let data = await db.run_query(query);
  return data;
}

//create a new article in the database
exports.add = async function add (book) {
  let query = "INSERT INTO users SET ?";
  let data = await db.run_query(query, book);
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

// exports.update = async function update (user, id) {
//   const query = "UPDATE users SET? WHERE user_id = ?;";
//   const values = [user, id];
//   const data = await db.run_query (query,values);
//   return data;
// }
exports.update = async function update (users) {
  let query = "UPDATE users SET? WHERE user_id = ?;";
  let values = [users, users.user_id];
  let data = await db.run_query (query,values);
  return data;
}

exports.delById = async function delById (id) {
  let query = "DELETE FROM users WHERE user_id =?;";
  let values = [id];
  let data = await db.run_query(query, values);
  return data;
}

exports.findByUsername = async function getByUsername(username)
{
    const query = "SELECT * FROM users WHERE first_name = ?;";
    const user = await db.run_query(query, username);
    return user;
}
