interface PerformerType {
    id: string;
    imgsrc: string;
    name: string;
    budget: number;
    percent: number;
  }
  
  const ProductTableData: PerformerType[] = [
    {
      id: "1",
      imgsrc: "/images/products/product-5.png",
      name: "iPhone 17 pro max-Pacific Blue-128GB storage",
      percent: 55,
      budget: 400
    },
    {
      id: "2",
      imgsrc: "/images/products/product-6.png",
      name: "Apple MacBook Pro 13 inch-M1-8/256GB-space",
      percent: 25,
      budget: 220
    },
    {
      id: "3",
      imgsrc: "/images/products/product-7.png",
      name: "PlayStation 5 DualSense Wireless Controller",
      percent: 15,
      budget: 155
    },
    {
      id: "4",
      imgsrc: "/images/products/product-8.png",
      name: "Amazon Basics Mesh, Mid-Back, Swivel Office De...",
      percent: 25,
      budget: 190
    },
    {
      id: "5",
      imgsrc: "/images/products/product-9.png",
      name: "Sony X85J 75 Inch Sony 4K Ultra HD LED Smart G...",
      percent: 55,
      budget: 136
    },
  ];



  // import { Pool, PoolClient } from 'pg';

// Configuration parameters
// const config = {
//   host: 'database-1-instance-1.cpy4cq202gb9.us-east-1.rds.amazonaws.com',
//   database: 'testing_db',
//   user: 'postgres',
//   password: 'contrasenia',
//   port: 5432, // Default Postgres port
// };

// // Create a connection pool
// const pool = new Pool(config);

// async function executeQuery(query: string, params?: any[]): Promise<any[]> {
//   let client: PoolClient;
//   try {
//     client = await pool.connect();
//     const result = await client.query(query, params);
//     return result.rows;
//   } catch (error) {
//     console.error('Error executing query:', error);
//     throw error;
//   } finally {
//     if (client) {
//       client.release();
//     }
//   }
// }

// // Example usage
// async function main() {
//   try {
//     const rows = await executeQuery('SELECT * FROM products');
//     console.log(rows);
//   } catch (error) {
//     console.error('Error:', error);
//   } finally {
//     await pool.end(); // Close the connection pool
//   }
// }


  
  export default ProductTableData;
  