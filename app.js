import mysql from "mysql2/promise";
const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "abhi123@",
    database: "mysql_db",
}
);
console.log("mysql connected successfully");


// await db.execute(`create database mysql_db`);
// console.log(await db.execute("show databases"));

//  await db.execute(`
//     CREATE TABLE users(
// id INT AUTO_INCREMENT PRIMARY KEY,
// username VARCHAR(100) NOT NULL,
// email VARCHAR(100) NOT NULL UNIQUE
//     );
//     `);

//await db.execute(`insert into users(username,email) values('abhishek','abhi123@gmail.com')`);

 const data = await db.execute(`select * from users`);
 console.log(data);