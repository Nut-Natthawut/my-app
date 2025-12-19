import Database from 'better-sqlite3';


function initializeDatabase() { 
    const option = { verbose: console.log };
    const db = new Database('app.db', option);
    return db;
}

const db = initializeDatabase();

export default db;