# Node PostgreSQL Project

## Installation

npm install

## Configure environment

Copy .env.example to .env.dev and update values.

## Run project

npm run dev

## Database

Create PostgreSQL database:

CREATE DATABASE mydb_dev;

Then create table:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT
);