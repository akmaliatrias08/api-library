import express from 'express';
import { AppDataSource } from './data_source';
import AuthorRoutes from './routes/author_routes';
import CategoryRoutes from './routes/category_routes';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Library API is running!');
});

app.use('/authors', AuthorRoutes);
app.use('/category', CategoryRoutes);


const PORT = 4118;
AppDataSource.initialize()
  .then(() => {
    console.log('Database connected');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err);
  });