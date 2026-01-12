import dotenv from 'dotenv';
dotenv.config();
import app from './src/app.js';
import connectDB from './src/db/db.js';


const PORT = process.env.PORT || 5000;

connectDB();


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to connect to the database', error);
});