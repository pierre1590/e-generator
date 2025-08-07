#!/usr/bin/env node
"use strict";
// This script is a command-line interface (CLI) for the 'e-generator' npm package.
// It simulates the behavior of tools like 'express-generator'.
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
// Function to create a file and write its content
const createFile = (filePath, content) => {
    try {
        fs.writeFileSync(filePath, content.trim());
        console.log(`File created: ${filePath}`);
    }
    catch (error) {
        console.error(`Error creating file ${filePath}:`, error);
    }
};
// Function to create a directory
const createDirectory = (dirPath) => {
    try {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`Directory created: ${dirPath}`);
    }
    catch (error) {
        console.error(`Error creating directory ${dirPath}:`, error);
    }
};
// Define the command-line interface
commander_1.program
    .name('e-generator')
    .description('Generates a new Node.js, Express, TypeScript, and MongoDB backend project.')
    .version('1.0.0');
commander_1.program
    .argument('<project_name>', 'The name of the new project directory.')
    .action((project_name) => {
    // 1. Define the paths
    const projectDir = path.resolve(process.cwd(), project_name);
    // 2. Check if the directory already exists
    if (fs.existsSync(projectDir)) {
        console.error(`\nError: The directory '${projectDir}' already exists. Please choose a different name.`);
        process.exit(1);
    }
    // 3. Create the project directory
    createDirectory(projectDir);
    process.chdir(projectDir);
    // 4. Content of the files to generate
    const packageJsonContent = `
{
  "name": "${project_name.toLowerCase().replace(' ', '-')}",
  "version": "1.0.0",
  "description": "Backend application with TypeScript, Express, and MongoDB.",
  "main": "dist/server.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js",
    "dev": "ts-node-dev --respawn server.ts"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.0.3",
    "express": "^4.18.2",
    "mongoose": "^6.8.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.15",
    "ts-node-dev": "^2.0.0",
    "typescript": "^4.9.4",
    "@types/cors": "^2.8.13",
    "@types/node": "^18.11.18"
  }
}
`;
    const serverTsContent = `
// server.ts
// Configures the Express server and the MongoDB connection with TypeScript.

import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const PORT: string | number = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURI: string = process.env.MONGO_URI as string;
if (!mongoURI) {
  console.error("MONGO_URI is not defined in the .env file!");
  process.exit(1);
}

mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Define a simple Mongoose schema
const entrySchema = new mongoose.Schema({
  name: { type: String, required: true },
  value: { type: Number, required: true },
});
const Entry = mongoose.model('Entry', entrySchema);

// API Routes
app.get('/api/entries', async (req: Request, res: Response) => {
  try {
    const entries = await Entry.find();
    res.json(entries);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/entries', async (req: Request, res: Response) => {
  const entry = new Entry({
    name: req.body.name,
    value: req.body.value,
  });

  try {
    const newEntry = await entry.save();
    res.status(201).json(newEntry);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(\`Server started on port \${PORT}\`);
});
`;
    const envContent = `
# .env
# This file contains sensitive credentials. DO NOT commit it to Git!

# MongoDB connection string.
# Replace <user>, <password>, and <dbname> with your credentials.
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.abcde.mongodb.net/<dbname>?retryWrites=true&w=majority

PORT=5000
`;
    const tsconfigContent = `
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "lib": ["es6"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": [
    "server.ts"
  ]
}
`;
    const gitignoreContent = `
# .gitignore
# This file tells Git which files (or patterns) it should ignore.

# Node modules
node_modules/

# Build output
dist/

# Environment variables
.env
`;
    // 5. Create the files
    createFile(path.join(projectDir, 'package.json'), packageJsonContent);
    createFile(path.join(projectDir, 'server.ts'), serverTsContent);
    createFile(path.join(projectDir, 'tsconfig.json'), tsconfigContent);
    createFile(path.join(projectDir, '.env'), envContent);
    createFile(path.join(projectDir, '.gitignore'), gitignoreContent);
    // 6. Create the README.md file
    createFile(path.join(projectDir, 'README.md'), `# ${project_name}

This is a backend project generated with e-generator.

## Getting Started

1. Install dependencies: \`npm install\`
2. Edit the .env file with your MongoDB credentials.
3. For development: \`npm run dev\`
4. For production: \`npm run build\` followed by \`npm start\`
`);
    // 8. Create directories
    const directories = [
        'src',
        'src/config',
        'src/controllers',
        'src/models',
        'src/routes',
        'src/utils',
    ];
    directories.forEach((dir) => {
        createDirectory(path.join(projectDir, dir));
    });
    // 9. Show the instructions
    console.log("\nBackend project created successfully!");
    console.log("\nNext steps:");
    console.log(`1. Enter the project folder: cd ${project_name}`);
    console.log("2. Install dependencies: npm install");
    console.log("3. Edit the .env file with your MongoDB credentials.");
    console.log("4. For development: npm run dev");
    console.log("5. For production: npm run build followed by npm start");
});
commander_1.program.parse(process.argv);
