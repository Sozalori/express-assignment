CREATE TABLE profiles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT NOT NULL
);

INSERT INTO profiles (name, age) VALUES ('john', 20);