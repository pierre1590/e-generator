## e-generator
`e-generator` is a command-line interface (CLI) tool that allows you to quickly generate a complete backend application based on Node.js, Express.js, TypeScript, MongoDB, and Mongoose.

This package automates the setup process, providing you with a clean and ready-to-develop project structure, including essential configuration files and an API example.


Index

- Installation
- Usage
- Features
- Project Structure
- Contributing
- License


Installation

To use `e-generator`, you can install it globally via npm:

```bash
npm install -g e-generator
```

Alternatively, you can use it directly without installation using npx:

```bash
npx e-generator <project_name>
```

Usage

To generate a new project, run the following command:

```bash
e-generator <project_name>
```

This will create a new directory called `<project_name>` with the initial project structure and files.

After the generation is complete, you can navigate into the project directory:
1) Change into the project directory:
```bash
cd <project_name>
```

2) Install the project dependencies:
```bash
npm install
```

3) Configure the database

```bash
# Create a .env file in the root of your project
touch .env

# Add your MongoDB connection string to the .env file
echo "MONGODB_URI=mongodb://localhost:27017/<your_database_name>" > .env
```
Replace the `MONGODB_URI` value with your actual MongoDB connection string.

4) Start the development server
- For development:
```bash
npm run dev
```

- For production:
```bash
npm run build
npm start
```

Features

- Automatic Setup: Quickly generates a complete backend application with sensible defaults.
- TypeScript Support: Built with TypeScript for better development experience and type safety.
- MongoDB Integration: Comes with Mongoose setup for easy MongoDB interactions.
- Configurable: Easily customize the generated project to fit your needs.

Project Structure

```bash
<project_name>
├── dist/
├── .env
├── .gitignore
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── utils/
├── package.json
├── tsconfig.json
└── README.md

```

Contributing

We welcome contributions to `e-generator`! If you'd like to contribute, please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and commit them with descriptive messages.
4. Push your changes to your forked repository.
5. Submit a pull request detailing your changes.

Please ensure that your code adheres to the project's coding standards and includes appropriate tests.

License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


keywords

- e-generator
- backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- CLI
- code generation