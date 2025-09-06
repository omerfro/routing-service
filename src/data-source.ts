import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();
const isCompiled = process.env.NODE_ENV === 'production';

export default new DataSource({
	type: 'postgres',
	host: process.env.DB_HOST,
	port: Number(process.env.DB_PORT),
	username: process.env.DB_USERNAME,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	// Dynamically switch between .ts (dev) and .js (prod)
	entities: [isCompiled ? 'dist/**/*.entity.js' : 'src/**/*.entity.ts'],
	migrations: [isCompiled ? 'dist/migrations/*.js' : 'src/migrations/*.ts'],
	synchronize: false, // must be false when using migrations!
});
