import { config as dotenvConfig } from 'dotenv';
import { DataSource, DataSourceOptions } from "typeorm";

dotenvConfig({ path: '.env' });

export const dataSourceOptions = {
    type: 'postgres',
    host: `${process.env.DB_HOST}`,
    port: +`${process.env.DB_PORT}`,
    username: `${process.env.DB_USERNAME}`,
    password: `${process.env.DB_PASSWORD}`,
    database: `${process.env.DB_NAME}`,
    synchronize: `${process.env.DB_SYNCHRONIZE}` === 'true',
    // entities: [__dirname + '/**/*.entity{.ts,.js}'],
    // migrations: [__dirname + '/db/migrations/*.js'],
    entities: ['dist/**/*.entity{.ts,.js}'],
    migrations: ['dist/db/migrations/*.js'],
    autoLoadEntities: true,
}

const dataSource = new DataSource(dataSourceOptions as DataSourceOptions);
export default dataSource;

