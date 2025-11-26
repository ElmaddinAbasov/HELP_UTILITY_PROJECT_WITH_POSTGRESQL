import {Client} from "pg";
import {data} from "./data.mjs";
export class database
{
	#client1;
	#client2;
	#dataClassObject;
	#defaultDBObject = {
		user : "postgres",
		password : "db1996",
		host : "localhost",
		port : 5432,
		database : "postgres",
		db_name : "js_db",
		table1 : "starter_tb ",
		table2 : "glossary_tb",
		table3 : "usage_tb"
	};
	#allQueries = {
		selectAllDatabases : "SELECT datname FROM pg_database;",
		createDatabase : "CREATE DATABASE ",
		createTable : "CREATE TABLE IF NOT EXISTS ",
		insert : "INSERT INTO "
	};
	#table1 = "( id SERIAL PRIMARY KEY, resource_name VARCHAR (255) NOT NULL, resource_url VARCHAR (255) NOT NULL);";
	#table2 = "( id SERIAL PRIMARY KEY, key_word VARCHAR (255) NOT NULL, meaning VARCHAR (255) NOT NULL);";
	#table3 = "(id SERIAL PRIMARY KEY, key_word VARCHAR (255) NOT NULL, html_src_path VARCHAR (255) NOT NULL);";
	#checkDatabaseExsistence(result)
	{
		let i;
                for (i = 0; i < result.rows.length; i++)
                {
			if (this.#defaultDBObject.db_name === result.rows[i].datname)
                        	return 1;
                }
		return 0;
	}

  	async #populateTable(data, table, query)
  	{
 		try
 		{
 			for (const [key, value] of data)
 				await this.#client2.query(this.#allQueries.insert + table + query, [`${JSON.stringify(key)}`, `${JSON.stringify(value)}`]);
 			return new Promise(resolver => {
 				resolver(1);
 			})
 		}
 		catch(error)
 		{
 			console.error("ERROR: In funciton populateTable failed to write data to a table " + table + error);
 		}
  	}
	constructor()
	{
		console.log("Constructor");
		this.#client1 = new Client({
			user : this.#defaultDBObject.user,
			password : this.#defaultDBObject.password,
			host : this.#defaultDBObject.host,
			port : this.#defaultDBObject.port,
			database : this.#defaultDBObject.database
		});
		this.#client2 = new Client({
			user : this.#defaultDBObject.user,
			password : this.#defaultDBObject.password,
			host : this.#defaultDBObject.host,
			port : this.#defaultDBObject.port,
			database : this.#defaultDBObject.db_name
		});
		this.#dataClassObject = new data();
	}
        async #createTables()
        {
                let result, map;
                console.log("createTables()\n");
                try
                {
                        await this.#client2.connect();
                        result = await this.#client2.query(this.#allQueries.createTable + this.#defaultDBObject.table1 + this.#table1);
                        result = await this.#client2.query(this.#allQueries.createTable + this.#defaultDBObject.table2 + this.#table2);
                        result = await this.#client2.query(this.#allQueries.createTable + this.#defaultDBObject.table3 + this.#table3);
                        await this.#populateTable(this.#dataClassObject.getStarter, this.#defaultDBObject.table1, '(resource_name, resource_url) VALUES($1, $2)');
                        await this.#populateTable(this.#dataClassObject.getGlossary, this.#defaultDBObject.table2, '(key_word, meaning) VALUES($1, $2)');
                        await this.#populateTable(this.#dataClassObject.getUsage, this.#defaultDBObject.table3, '(key_word, html_src_path) VALUES($1, $2)');
                        await this.#client2.end();
                }
                catch (error)
                {
                        console.error("ERROR : createTables()" + error);
                }
        }	
        async init()
        {
                console.log("init");
                let result, i, res;
                try
                {
                        await this.#client1.connect();
                        result = await this.#client1.query(this.#allQueries.selectAllDatabases);
                        res = this.#checkDatabaseExsistence(result);
                        if (res === 1)
                        {
                                await this.#client1.end();
                                return;
                        }
                        result = await this.#client1.query(this.#allQueries.createDatabase + this.#defaultDBObject.db_name);
                        console.log("database was created");
                        await this.#client1.end();
			await this.#createTables();
                }
                catch(error)
                {
                        console.error(error);
                }
        }	
};
